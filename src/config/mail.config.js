import "dotenv/config";
import { tavily } from "@tavily/core";
import nodemailer from "nodemailer";
export class Configs {
  static tvly = tavily({ apiKey: process.env.TAVILY_API_KEY });
  static mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    service: process.env.SMTP_SERVICE,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}
