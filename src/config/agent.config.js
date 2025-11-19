import { humanInTheLoopMiddleware } from "langchain";
import { Tools } from "../tools/tools";
import { Prompts } from "../utils/prompt";
import { MemorySaver } from "@langchain/langgraph";

export const gentRai = createAgent({
  model: Llms.gemini,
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