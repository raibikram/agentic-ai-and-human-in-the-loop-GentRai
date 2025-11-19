import readline from "node:readline/promises";
import "dotenv/config";
import { Command, MemorySaver } from "@langchain/langgraph";
import { createAgent, humanInTheLoopMiddleware } from "langchain";
import { GetWeatherResultSchema } from "./schema/weatherSchema.js";
import { Tools } from "./tools/tools.js";
import { Prompts } from "./utils/prompt.js";
import { LLMS } from "./config/llms.js";
// CREATE AGENT
const gentRai = createAgent({
  model: LLMS.gemini,
  tools: [
    Tools.getEmails,
    Tools.refund,
    Tools.getWeatherTool,
    Tools.getWebSearch,
  ],
  systemPrompt: Prompts.AGENT_SYSTEMPROMPT,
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
    const response = await gentRai.invoke(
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

    console.log("AI:", output);
  }
  rl.close();
}
main();
