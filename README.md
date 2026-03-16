# 🦁 Nittany Food Science AI

**AI-powered graduate student assistant for the Department of Food Science at Penn State University**

A RAG (Retrieval-Augmented Generation) chatbot that answers graduate student questions grounded entirely in the official 2025–2026 Food Science Graduate Handbook. Built with Next.js and powered by Claude (Anthropic).

![Penn State Food Science](https://img.shields.io/badge/Penn%20State-Food%20Science-001E44?style=for-the-badge&labelColor=1E407C)
![Powered by Claude](https://img.shields.io/badge/Powered%20by-Claude-009CDE?style=for-the-badge)

---

## ✨ Features

- **Instant, cited answers** — Every response references the specific handbook page and policy
- **Personalized to your program** — Knows if you're M.S. or Ph.D., with/without M.S., international
- **Smart deadline awareness** — Surfaces relevant deadlines based on your program stage
- **Direct routing to contacts** — Tells you exactly who to email and for what
- **Beautiful Penn State branding** — Nittany Navy, Beaver Blue, and all official brand colors
- **Multilingual support** — Claude handles questions in any language

## 🚀 Quick Start (5 minutes)

### Prerequisites

- **Node.js 18+** — [Download here](https://nodejs.org/)
- **Anthropic API Key** — [Get one here](https://console.anthropic.com/) (free credits available)

### Step 1: Install dependencies

```bash
cd nittany-food-science-ai
npm install
```

### Step 2: Add your API key

Create a file called `.env.local` in the project root:

```bash
# Copy the example file
cp .env.example .env.local
```

Then edit `.env.local` and replace the placeholder with your real key:

```
ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

### Step 3: Run it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. That's it! 🎉

---

## 📁 Project Structure

```
nittany-food-science-ai/
├── src/
│   ├── app/
│   │   ├── api/chat/route.js    # API endpoint (calls Claude)
│   │   ├── globals.css           # Penn State brand styling
│   │   ├── layout.js             # HTML layout
│   │   └── page.js               # Main chat interface
│   └── lib/
│       ├── knowledgeBase.js      # Handbook content (structured)
│       └── systemPrompt.js       # Claude system prompt builder
├── .env.example                  # API key template
├── package.json
├── tailwind.config.js            # Penn State brand colors
└── README.md
```

## 🔧 How It Works

1. **Student asks a question** in the chat interface
2. **Keyword retrieval** searches the structured knowledge base for relevant handbook sections
3. **System prompt** is built with the retrieved context + student profile
4. **Claude** generates a grounded, cited answer using only the provided context
5. **Sources** are displayed below each answer for verification

## 📖 Knowledge Base

The knowledge base (`src/lib/knowledgeBase.js`) contains structured excerpts from:

- Food Science Graduate Handbook 2025–2026 (all sections)
- Individual Development Plan (IDP) form
- Annual Graduate Student Evaluation form
- Defense Seminar Review form
- Exit Interview Questionnaire
- Graduation Checkout List

### Updating the Knowledge Base

To add or update content, edit `src/lib/knowledgeBase.js`. Each entry has:

```javascript
{
  id: "unique-id",
  title: "Human-readable title",
  degree: "all" | "ms" | "phd" | "phd-with-ms" | "phd-without-ms",
  stage: "year-1" | "year-2" | "year-3" | "pre-defense" | "graduation" | "all",
  topic: "coursework" | "qualifying-exam" | "defense" | "funding" | etc.,
  content: "The actual handbook content...",
  source: "Handbook p.X"
}
```

---

## 🤝 Sharing with Others

### Option A: GitHub (Recommended)

The best way to share this with your team:

```bash
# Initialize git repo
git init
git add .
git commit -m "Initial commit: Nittany Food Science AI"

# Create a repo on GitHub, then:
git remote add origin https://github.com/YOUR-USERNAME/nittany-food-science-ai.git
git branch -M main
git push -u origin main
```

Others can then clone and run it:
```bash
git clone https://github.com/YOUR-USERNAME/nittany-food-science-ai.git
cd nittany-food-science-ai
npm install
# Add their own .env.local with API key
npm run dev
```

> ⚠️ **Important:** Never commit your `.env.local` file (it's in `.gitignore`). Each person needs their own API key.

### Option B: Share as ZIP

Zip the project folder and share via email, OneDrive, or Google Drive. Recipients follow the Quick Start steps above.

### Option C: Deploy for Everyone (No Local Setup Needed)

Deploy to [Vercel](https://vercel.com) for free:

1. Push to GitHub (see Option A)
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Add `ANTHROPIC_API_KEY` as an environment variable in Vercel settings
4. Deploy — you'll get a URL like `https://nittany-food-science-ai.vercel.app`
5. Share that URL with anyone!

---

## 🎨 Customization

### Adding More Questions to Knowledge Base

Edit `src/lib/knowledgeBase.js` to add new sections from updated handbooks or policies.

### Changing the System Prompt

Edit `src/lib/systemPrompt.js` to adjust the chatbot's personality, citation style, or contact directory.

### Styling

The app uses Penn State's official brand colors defined in `tailwind.config.js`:
- **Nittany Navy:** #001E44
- **Beaver Blue:** #1E407C
- **Pugh Blue:** #96BEE6
- **PA Sky:** #009CDE

---

## 📊 Cost Estimate

Using Claude Sonnet through the API is very affordable:
- ~$0.003 per message (input) + ~$0.015 per response (output)
- A student asking 20 questions costs roughly $0.36
- 50 students × 20 questions/month ≈ **$18/month**

---

## 🏫 Credits

Built for the **Department of Food Science**, College of Agricultural Sciences, Penn State University.

Knowledge base derived from the 2025–2026 Food Science Graduate Handbook.

Powered by [Claude](https://anthropic.com) (Anthropic) and [Next.js](https://nextjs.org).

---

*We Are!* 🦁
