import { tool } from "langchain";
import { gmailEmails } from "./gmailList.js";
import axios from "axios";
import z from "zod";
import { Configs } from "./config.js";

export class Tools {
  // TOOL 1: Fetch emails
  static getEmails = tool(() => JSON.stringify(gmailEmails), {
    name: "get_emails",
    description: "Get email data from inbox.",
  });

  // TOOL 2: Refund
  static refund = tool(
    ({ emails }) => {
      // Simulate backend refund logic
      return `Refund processed for: ${emails.join(", ")}`;
    },
    {
      name: "refund",
      description: "Process refunds for provided email addresses.",
      // systemPrompt:SYSTEM_PROMPT,
      schema: z.object({
        emails: z
          .array(z.string())
          .describe("List of email addresses that requested refunds."),
      }),
    }
  );
  // 🌤️ TOOL 3: Weather
  static getWeatherTool = tool(
    async ({ city }) => {
      try {
        const url = `https://wttr.in/${city.toLowerCase()}?format=%C+%t`;
        const response = await axios.get(url, { responseType: "text" });
        return `The weather in ${city} is ${response.data}`;
      } catch (error) {
        return `Sorry, I couldn't fetch the weather for ${city}.`;
      }
    },
    {
      name: "get_weather",
      description: "Return the current weather information for the given city.",
      schema: z.object({
        city: z.string().describe("Name of the city to get weather for."),
      }),
    }
  );

  // 🌐 TOOL 4: Web Search
  static getWebSearch = tool(
    async ({ query }) => {
      try {
        const response = await Configs.tvly.search(query);
        return JSON.stringify(response);
      } catch (error) {
        return `Error while searching for "${query}": ${error.message}`;
      }
    },
    {
      name: "web_search",
      description:
        "Search the web for the given query and return relevant information.",
      schema: z.object({
        query: z.string().describe("Search query or topic to look up online."),
      }),
    }
  );
}
