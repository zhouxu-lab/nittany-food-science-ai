"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import ReactMarkdown from "react-markdown";

// ─── ICONS (inline SVG) ──────────────────────────────────────────────────────
const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);
const SparkleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
  </svg>
);
const BookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
  </svg>
);
const GradCapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5" />
  </svg>
);
const ChevronIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);
const InfoIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
  </svg>
);

// ─── SUGGESTED QUESTIONS ─────────────────────────────────────────────────────
const SUGGESTED_QUESTIONS_MS = [
  { text: "What are the M.S. degree credit requirements?", icon: "📚" },
  { text: "When do I need to form my thesis committee?", icon: "👥" },
  { text: "What deadlines do I need to know for graduation?", icon: "📅" },
  { text: "What fellowships and scholarships are available?", icon: "💰" },
  { text: "Who should I contact about scheduling my defense?", icon: "👤" },
  { text: "What courses are offered in Spring 2026?", icon: "🎓" },
];

const SUGGESTED_QUESTIONS_PHD = [
  { text: "What are the Ph.D. degree credit requirements?", icon: "📚" },
  { text: "How is the Qualifying Exam structured?", icon: "📝" },
  { text: "What is the Oral Comprehensive Examination?", icon: "🗣️" },
  { text: "What fellowships and scholarships are available?", icon: "💰" },
  { text: "What deadlines do I need to know for graduation?", icon: "📅" },
  { text: "What courses are offered in Spring 2026?", icon: "🎓" },
];

const SUGGESTED_QUESTIONS_DEFAULT = [
  { text: "What are the M.S. degree credit requirements?", icon: "📚" },
  { text: "How is the Qualifying Exam structured?", icon: "📝" },
  { text: "What deadlines do I need to know for graduation?", icon: "📅" },
  { text: "What fellowships and scholarships are available?", icon: "💰" },
  { text: "Who should I contact about scheduling my defense?", icon: "👤" },
  { text: "What courses are offered in Spring 2026?", icon: "🎓" },
];

// ─── TYPING INDICATOR ────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 message-enter">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nittany-navy to-beaver-blue flex items-center justify-center flex-shrink-0 shadow-md">
        <SparkleIcon />
      </div>
      <div className="bg-white rounded-2xl rounded-tl-md px-5 py-3.5 shadow-sm border border-gray-100">
        <div className="flex gap-1.5 items-center h-5">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

// ─── MESSAGE COMPONENT ───────────────────────────────────────────────────────
function Message({ message, isLast }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""} ${isLast ? "message-enter" : ""}`}>
      {/* Avatar */}
      {isUser ? (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pa-sky to-beaver-blue flex items-center justify-center flex-shrink-0 shadow-md">
          <GradCapIcon />
        </div>
      ) : (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-nittany-navy to-beaver-blue flex items-center justify-center flex-shrink-0 shadow-md">
          <span className="text-white"><SparkleIcon /></span>
        </div>
      )}
      {/* Bubble */}
      <div className={`max-w-[85%] ${isUser
        ? "bg-nittany-navy text-white rounded-2xl rounded-tr-md px-5 py-3.5 shadow-md"
        : "bg-white text-gray-800 rounded-2xl rounded-tl-md px-5 py-3.5 shadow-sm border border-gray-100"
      }`}>
        {isUser ? (
          <p className="text-sm leading-relaxed">{message.content}</p>
        ) : (
          <div className="markdown-content text-sm">
            <ReactMarkdown>{message.content}</ReactMarkdown>
          </div>
        )}
        {/* Sources */}
        {message.sources && message.sources.length > 0 && (
          <div className="mt-3 pt-2.5 border-t border-gray-100">
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1.5">
              <BookIcon />
              <span className="font-medium">Sources</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {message.sources.map((s, i) => (
                <span key={i} className="inline-flex items-center gap-1 text-xs bg-blue-50 text-beaver-blue px-2 py-0.5 rounded-full">
                  {s.source}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ONBOARDING MODAL ────────────────────────────────────────────────────────
function OnboardingModal({ onComplete }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0, 30, 68, 0.7)", backdropFilter: "blur(8px)" }}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden animate-fade-in">
        <div className="psu-stripe h-2" />
        <div className="p-8 text-center">
          <div className="mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pa-sky bg-blue-50 px-3 py-1 rounded-full">
              <SparkleIcon /> Nittany Food Science AI
            </span>
          </div>
          <h2 className="text-xl font-bold text-nittany-navy mb-1.5">I am a...</h2>
          <p className="text-sm text-gray-500 mb-7">Select your program to get started.</p>

          <div className="space-y-3">
            <button
              onClick={() => onComplete({ degree: "ms" })}
              className="onboard-card w-full p-5 rounded-xl border-2 border-gray-200 hover:border-beaver-blue hover:bg-blue-50 transition-all"
            >
              <div className="text-2xl mb-1">🎓</div>
              <div className="font-bold text-nittany-navy">Master's Student</div>
              <div className="text-xs text-gray-500 mt-0.5">M.S. in Food Science</div>
            </button>

            <button
              onClick={() => onComplete({ degree: "phd" })}
              className="onboard-card w-full p-5 rounded-xl border-2 border-gray-200 hover:border-beaver-blue hover:bg-blue-50 transition-all"
            >
              <div className="text-2xl mb-1">🔬</div>
              <div className="font-bold text-nittany-navy">Ph.D. Student</div>
              <div className="text-xs text-gray-500 mt-0.5">Doctor of Philosophy in Food Science</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────
export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [studentProfile, setStudentProfile] = useState({});
  const [error, setError] = useState(null);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Focus input after onboarding
  useEffect(() => {
    if (!showOnboarding) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [showOnboarding]);

  const handleOnboardingComplete = (profile) => {
    setStudentProfile(profile);
    setShowOnboarding(false);

    // Add welcome message
    const degreeLabel = profile.degree === "ms" ? "M.S." : profile.degree === "phd" ? "Ph.D." : null;
    const welcome = degreeLabel
      ? `Welcome! I see you're a ${degreeLabel} student${profile.degree === "phd" && profile.hasMS !== null ? (profile.hasMS ? " who entered with a Master's" : " who entered without a Master's") : ""}${profile.international ? " and an international student" : ""}. I'll tailor my answers to your specific requirements.\n\nI'm here to help you navigate the Food Science graduate program — from coursework and deadlines to forms and contacts. Ask me anything, or try one of the suggested questions below! 🦁`
      : "Welcome! I'm the **Nittany Food Science Assistant** — your AI guide through the Penn State Food Science graduate program.\n\nI can help with degree requirements, deadlines, forms, fellowships, contacts, and more. All my answers are grounded in the official 2025–2026 Graduate Handbook.\n\nAsk me anything, or try a suggested question below! 🦁";

    setMessages([{ role: "assistant", content: welcome }]);
  };

  const sendMessage = useCallback(async (messageText) => {
    if (!messageText.trim() || isLoading) return;

    const userMessage = { role: "user", content: messageText.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.filter((m) => m.role === "user" || m.role === "assistant"),
          studentProfile,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to get response");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.message, sources: data.sources },
      ]);
    } catch (err) {
      setError(err.message);
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: `I'm having trouble connecting right now. **Error:** ${err.message}\n\nPlease make sure your \`.env.local\` file contains a valid \`ANTHROPIC_API_KEY\`. If you need help, check the README.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, studentProfile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestion = (text) => {
    sendMessage(text);
  };

  const hasMessages = messages.length > 1;

  return (
    <div className="h-screen flex flex-col">
      {showOnboarding && <OnboardingModal onComplete={handleOnboardingComplete} />}

      {/* ── HEADER ── */}
      <header className="bg-nittany-navy text-white shadow-lg flex-shrink-0">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
              <span className="text-pugh-blue"><SparkleIcon /></span>
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight leading-tight">Nittany Food Science AI</h1>
              <p className="text-[11px] text-pugh-blue font-medium">Penn State • College of Agricultural Sciences</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {studentProfile.degree && (
              <span className="text-[11px] bg-white/10 text-pugh-blue px-2.5 py-1 rounded-full font-medium">
                {studentProfile.degree === "ms" ? "M.S." : "Ph.D."} Student
              </span>
            )}
            <button
              onClick={() => {
                setMessages([]);
                setShowOnboarding(true);
                setStudentProfile({});
                setError(null);
              }}
              className="text-[11px] text-white/50 hover:text-white/80 transition-colors font-medium px-2 py-1"
            >
              Reset
            </button>
          </div>
        </div>
        <div className="h-[2px] bg-gradient-to-r from-beaver-blue via-pa-sky to-pugh-blue" />
      </header>

      {/* ── CHAT AREA ── */}
      <main className="flex-1 overflow-y-auto chat-scroll">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {/* Messages */}
          <div className="space-y-5">
            {messages.map((msg, i) => (
              <Message key={i} message={msg} isLast={i === messages.length - 1} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={chatEndRef} />
          </div>

          {/* Suggested questions — show when few messages */}
          {!hasMessages && !showOnboarding && messages.length > 0 && (
            <div className="mt-8 animate-fade-in">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wider">
                <InfoIcon />
                Try asking
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(studentProfile.degree === "ms" ? SUGGESTED_QUESTIONS_MS : studentProfile.degree === "phd" ? SUGGESTED_QUESTIONS_PHD : SUGGESTED_QUESTIONS_DEFAULT).map((q, i) => (
                  <button
                    key={i}
                    onClick={() => handleSuggestion(q.text)}
                    className="onboard-card text-left p-3.5 rounded-xl bg-white border border-gray-150 hover:border-pugh-blue transition-all group"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-lg flex-shrink-0 mt-0.5">{q.icon}</span>
                      <span className="text-sm text-gray-700 group-hover:text-nittany-navy transition-colors leading-snug">{q.text}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ── INPUT BAR ── */}
      {!showOnboarding && (
        <div className="flex-shrink-0 border-t border-gray-200 bg-white/80 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <form onSubmit={handleSubmit} className="flex items-end gap-2.5">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  placeholder="Ask about requirements, deadlines, forms, contacts..."
                  rows={1}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-pugh-blue transition-all"
                  style={{ maxHeight: "120px" }}
                  disabled={isLoading}
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="flex-shrink-0 w-11 h-11 rounded-xl bg-nittany-navy text-white flex items-center justify-center transition-all hover:bg-beaver-blue disabled:opacity-30 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
              >
                <SendIcon />
              </button>
            </form>
            <p className="text-center text-[10px] text-gray-400 mt-2">
              Answers grounded in the 2025–2026 Food Science Graduate Handbook. Always verify critical decisions with your advisor or the Graduate Program Coordinator.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
