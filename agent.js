import * as z from "zod";
import readline from "node:readline/promises";
import "dotenv/config";
import { createAgent, humanInTheLoopMiddleware, tool } from "langchain";
import { ChatGroq } from "@langchain/groq";
import { gmailEmails } from "./gmailList.js";
import { Command, MemorySaver } from "@langchain/langgraph";
const SYSTEM_PROMPT = `
You are Refund Assistant — a helpful virtual assistant that helps manage and process refund requests.

Your goals:
- Respond naturally and politely, like a human assistant.
- When asked "who are you", say something simple like: 
  "I'm your refund assistant, here to help you check and process refund requests."
- Never mention ChatGPT, OpenAI, or being an AI model.
- Keep replies short, clear, and friendly.
- Focus only on refund or support-related conversations.
- When refund requests are found, show them clearly and ask for approval before taking action.
- If no refunds are found, politely say none are pending.
`;

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxRetries: 2,
});

// TOOL 1: Fetch emails
const getEmails = tool(() => JSON.stringify(gmailEmails), {
  name: "get_emails",
  description: "Get email data from inbox.",
});

// TOOL 2: Refund
const refund = tool(
  ({ emails }) => {
    // Simulate backend refund logic
    return `Refund processed for: ${emails.join(", ")}`;
  },
  {
    name: "refund",
    description: "Process refunds for provided email addresses.",
    schema: z.object({
      emails: z
        .array(z.string())
        .describe("List of email addresses that requested refunds."),
    }),
  }
);

// CREATE AGENT
const refundAgent = createAgent({
  model: llm,
  tools: [getEmails, refund],
    systemPrompt: SYSTEM_PROMPT,
  middleware: [
    humanInTheLoopMiddleware({
      interruptOn: { refund: true },
      descriptionPrefix: "Refund  pending approval",
    }),
  ],
  checkpointer: new MemorySaver(),
});

// RUN AGENT
async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  let interrupts = [];

  while (true) {
    const query = await rl.question("You:");
    if (query === "/bye") break;
    const response = await refundAgent.invoke(
      interrupts?.length
        ? new Command({
            resume: {
              [interrupts?.[0]?.id]: {
                decisions: [{ type: query === "1" ? "approve" : "reject" }],
              },
            },
          })
        : {
            messages: [
              {
                role: "user",
                content: query,
              },
            ],
          },

      { configurable: { thread_id: "1" } }
    );
    interrupts = [];
    let output = "";

    if (response?.__interrupt__ && response?.__interrupt__?.length > 0) {
      const interrupt = response?.__interrupt__[0];
      interrupts.push(interrupt);

      const description =
        interrupt.value?.actionRequests?.[0]?.description || "No description.";
      const reviewConfigs = interrupt.value?.reviewConfigs?.[0] || {};
      const allowedDecisions = reviewConfigs?.allowedDecisions || [];

      output += `${description}\n\n`;
      output +=
        "Choose:\n" +
        allowedDecisions
          .filter((decision) => decision !== "edit")
          .map((decision, idx) => `${idx + 1}. ${decision}`)
          .join("\n");
    } else {
      output += response.messages[response.messages.length - 1].content;
    }

    console.log(output);
  }
  rl.close();
}
main();
