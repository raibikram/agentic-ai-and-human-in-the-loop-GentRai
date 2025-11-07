import "dotenv/config";
import { tavily } from "@tavily/core";
export class Configs {
  static tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
}
