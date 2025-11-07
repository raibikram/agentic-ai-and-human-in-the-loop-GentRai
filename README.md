## 🤖 **GentRai — Your Agentic AI Virtual Assistant**

**By [Bikram Rai](https://bikram-rai.com.np)**
_Full Stack Developer · Software Engineer_

---

### 🧠 **Overview**

**GentRai** is an **agentic AI automation assistant** built for the command line.
It combines **human-in-the-loop decision making** with **intelligent task automation**,
allowing you to stay in control while your AI handles the routine work.

It can seamlessly perform:

- 💸 **Refund Management** – detect, review, and approve refund requests
- 🌦️ **Weather Updates** – fetch real-time weather data
- 🌐 **Web Search** – gather quick insights from the internet
- 📩 **Email Fetching** – simulate or check your inbox for refund messages

Built for developers who love practical AI tools — **lightweight, extensible, and human-friendly**.

---

### ⚙️ **Environment Setup**

Create a `.env` file in the root directory:

```bash
GOOGLE_GEMINI_MODEL=gemini-2.5-flash
GOOGLE_API_KEY=your_google_api_key
TAVILY_API_KEY=your_tavily_api_key

SMTP_USER="johndoe@gmail.com"
SMTP_PASS="pass"
SMTP_PORT=465
SMTP_SERVICE=gmail
SMTP_HOST=smtp.gmail.com
```

---

### 🛠️ **Installation**

```bash
pnpm install
```

---

### 🚀 **Run the Assistant**

```bash
pnpm dev
```

**Example Interaction:**

```
You: check refund requests
AI: Refund pending approval
Choose:
1. approve
2. reject

You: 1
AI: Refund processed successfully ✅
```

---

### 🖥️ **Demo Previews**

#### 💸 Refund Workflow (Human-in-the-Loop)

![GentRai Refund Demo](./public/GenRaiSendMail.png)

#### 📧 Refund Confirmation Email

![GentRai Mail Demo](./public/GenRaiMail.png)

#### 🌦️ Weather & Web Search

![GentRai Info Demo](./public/GenRai.png)

---

### 📂 **Project Structure**

| File        | Description                           |
| ----------- | ------------------------------------- |
| `agent.js`  | CLI runner for GentRai                |
| `tools.js`  | Refund, Weather, and Web Search tools |
| `llms.js`   | Model and LLM setup                   |
| `prompt.js` | Defines assistant behavior & tone     |

---

Got it 👍 — here’s a cleaner, more professional version without “hands-on”:

---

### 👨‍💻 **About the Creator**

**Bikram Rai** — a passionate **Full Stack Developer** and **Software Engineer** skilled in **backend**, **frontend**, and **DevOps** using **JavaScript** and **TypeScript**.
He focuses on building **agentic AI systems**, **automation workflows**, and **scalable web applications** that blend intelligence with real-world practicality.

🌐 **Website:** [https://bikram-rai.com.np](https://bikram-rai.com.np)

---

### 🧩 **Coming Soon**

- 🔁 Real Gmail & Refund API integration
- 📊 Dashboard UI for analytics
- 🧠 Memory persistence across sessions
- 🤝 Multi-agent collaboration mode

---
