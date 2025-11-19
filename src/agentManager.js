import { createAgent, tool } from "langchain";
import * as z from "zod";
import { LLMS } from "./config/llms.js";

const fetchAvailablePlans = tool(
  async () => {
    return JSON.stringify([
      { plan_id: "1", price_inr: 399, speed: "30MB/s" },
      { plan_id: "2", price_inr: 999, speed: "100MB/s" },
      { plan_id: "3", price_inr: 1499, speed: "200MB/s" },
    ]);
  },
  {
    name: "fetch_available_plans",
    description: "Fetches the available internet plans.",
    schema: z.object({}), // no input
  }
);

const salesAgent = createAgent({
  model: LLMS.gemini,
  tools: [fetchAvailablePlans],
  content: [{ text: "..." }],
  systemPrompt:
    "Always mention you are a BroadBand Company sales agent. You are an expert sales agent for an internet broadband company.",
});

async function runAgent(query) {
  const response = await salesAgent.invoke({
    messages: [{ role: "user", content: query }],
  });

  const final = response.messages[response.messages.length - 1];
  console.log("Sales Agent:", final.content);
}

runAgent("Hey there, I want to know the available plans.");
