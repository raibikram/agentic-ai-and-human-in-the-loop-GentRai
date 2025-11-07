## 🤖 **GentRai — Your Smart Virtual Assistant**

**By [Bikram Rai](https://bikram-rai.com.np)**
*Full Stack Developer · Software Engineer*

---

### 🧠 **Overview**

**GentRai** is an intelligent, command-line virtual assistant designed to simplify your workflow.
It can seamlessly handle tasks like:

* 💸 **Refund Management** – view, approve, or reject refund requests
* 🌦️ **Weather Updates** – get live weather for any city
* 🌐 **Web Search** – fetch quick information from the internet
* 📩 **Email Fetching** – simulate or read inbox messages

Lightweight, extensible, and human-like — built for developers who want smart automation.

---

### ⚙️ **Environment Setup**

Create a `.env` file in the project root:

```bash
GOOGLE_GEMINI_MODEL=gemini-2.5-flash
GOOGLE_API_KEY=your_google_api_key
TAVILY_API_KEY=your_tavily_api_key
```

---

### 🛠️ **Installation**

Install dependencies:

```bash
pnpm install
```

---

### 🚀 **Run the Assistant**

Start the CLI assistant:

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
### **Here’s how GentRai works in action**

![GentRai CLI Demo](./public/GenRaiSendMail.png)
---
### **Refund Confirmation mail**
![GentRai CLI Demo](public/GenRaiMail.png)

### **weather and web search**
![GentRai CLI Demo](./public/GenRai.png)
---

### 📂 **Project Structure**

| File        | Description                              |
| ----------- | ---------------------------------------- |
| `agent.js`   | CLI runner for GentRai                   |
| `tools.js`  | Refund, Weather, and Web Search tools    |
| `llms.js`   | Model and LLM configuration              |
| `prompt.js` | Defines system prompt and assistant tone |

---

### 👨‍💻 **About the Creator**

**Bikram Rai** — a passionate **Full Stack Developer & Software Engineer** dedicated to building intelligent assistants and scalable web applications.

🌐 **Website:** [https://bikram-rai.com.np](https://bikram-rai.com.np)

---

### 🧩 **Coming Soon**

* 🔁 Integration with real Gmail & refund APIs
* 📊 Dashboard UI for refund analytics
* 🧠 Memory persistence across sessions


