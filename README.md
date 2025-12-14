# 🤖 Multi-Persona AI Chatbot Platform


live link - https://multimodal-chatbot-2v606lbw3.vercel.app/

A modern, interactive **AI chatbot web application** that allows users to chat with different AI personalities such as **Comedy, Love, Serious, Study, Motivational, and Professional** — all from a single interface.

This project focuses on **persona engineering**, clean UI, and scalable architecture rather than a basic chatbot demo.

---

## 🚀 Features

* 🎭 **Multiple AI Personas**

  * Comedy Bot 😂
  * Love / Romantic Bot ❤️
  * Serious Advisor 🧠
  * Study Tutor 📚
  * Motivational Coach 🔥

  * Professional Assistant 👔

* 🎨 **Modern UI**

  * ChatGPT-like interface
  * Dark mode by default
  * Smooth animations
  * Responsive (mobile + desktop)

* 🧠 **Persona-Driven AI Responses**

  * Dynamic system prompts
  * Each persona behaves distinctly
  * Consistent tone and personality

* 💬 **Chat Experience**

  * Message bubbles
  * Typing indicator
  * Markdown & code block support
  * Chat history stored locally

* 🔐 **Secure API Handling**

  * API key stored only on backend
  * Frontend never exposes secrets

---

## 🛠️ Tech Stack

### Frontend

* React + Vite (or Next.js)
* Tailwind CSS
* shadcn/ui
* Framer Motion
* Markdown Renderer

### Backend

* Node.js
* Express.js
* REST API

### AI Model

* **Groq API (Free Tier)**

  * Model: `llama3-8b-8192`

---

## 🧩 Persona Architecture

Each persona is controlled using a **system prompt**.

Example:

```js
const personas = {
  comedy: {
    name: "Comedy Bot",
    systemPrompt:
      "You are a witty, humorous, playful AI that uses jokes, emojis, and light sarcasm but never offensive."
  },
  study: {
    name: "Study Tutor",
    systemPrompt:
      "You are a patient teacher who explains concepts step by step with examples and simple language."
  }
};
```

The selected persona dynamically modifies the AI’s behavior at runtime.

---

## 📁 Project Structure

```
multi-persona-chatbot/
│
├── frontend/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   └── main.jsx
│
├── backend/
│   ├── routes/
│   │   └── chat.js
│   ├── personas.js
│   ├── server.js
│   └── .env
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/multi-persona-chatbot.git
cd multi-persona-chatbot
```

---

### 2️⃣ Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
```

Start backend:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

## 🔄 API Endpoint

### POST `/api/chat`

**Request**

```json
{
  "persona": "comedy",
  "messages": [
    { "role": "user", "content": "Tell me a joke" }
  ]
}
```

**Response**

```json
{
  "reply": "Why don’t programmers like nature? Too many bugs 😄"
}
```

---

## 🧠 Why This Project Matters

Unlike basic chatbot demos, this project demonstrates:

* Prompt engineering skills
* AI behavior control
* Clean frontend + backend separation
* Scalable product thinking

This makes it **resume-worthy** and **startup-ready**.

---

## 🚀 Future Enhancements

* Voice input & output 🎙️
* User authentication 🔐
* Long-term memory per user 🧠
* Custom persona creator 🧩
* Emotion-aware responses
* Multi-agent debate mode

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## 🙌 Author

Built with passion for **AI, product design, and future-ready systems**.

> “This is not just a chatbot — it’s a personality-driven AI platform.”
