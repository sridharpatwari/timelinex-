// src/pages/EventDetails.jsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

const BASE_URL = "http://127.0.0.1:5000";

const EventDetails = () => {
  const { event } = useParams();
  const navigate = useNavigate();
  const decodedEvent = decodeURIComponent(event);

  // SECTION
  const [activeSection, setActiveSection] = useState("description");

  // STREAM DATA
  const [streamingDesc, setStreamingDesc] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [audioURL, setAudioURL] = useState(null);

  const [loadingText, setLoadingText] = useState(true);
  const [loadingAudio, setLoadingAudio] = useState(true);

  // BOT STATE
  const [botMessages, setBotMessages] = useState([
    { from: "bot", text: "Hi! Ask me anything about this historical event." },
  ]);
  const [botInput, setBotInput] = useState("");
  const [chatOpen, setChatOpen] = useState(false);

  // STREAM TEXT + AUDIO (CLEANED)
  useEffect(() => {
    let cancelled = false;

    const loadBoth = async () => {
      setStreamingDesc("");
      setDisplayedText("");
      setAudioURL(null);
      
      setLoadingText(true);
      setLoadingAudio(true);

      try {
        const response = await fetch(`${BASE_URL}/event/stream-both`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ event: decodedEvent }),
        });

        if (!response.body) return;

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done || cancelled) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            if (!line.trim()) continue;

            if (line.startsWith("TEXT::")) {
              const content = line.replace("TEXT::", "");
              setStreamingDesc((prev) => prev + content);
            }

            if (line.startsWith("AUDIO::")) {
              const url = line.replace("AUDIO::", "").trim();
              if (url) {
                setAudioURL(BASE_URL + url);
                setLoadingAudio(false);
              }
            }
          }
        }

        if (!cancelled) {
          setLoadingText(false);
        }
      } catch (err) {
        console.error("STREAM ERROR:", err);
        setLoadingText(false);
        setLoadingAudio(false);
      }
    };

    loadBoth();
    return () => {
      cancelled = true;
    };
  }, [decodedEvent]);

  // TYPING EFFECT
  useEffect(() => {
    if (!streamingDesc) {
      setDisplayedText("");
      return;
    }

    let cancelled = false;

    const interval = setInterval(() => {
      if (cancelled) return;

      setDisplayedText((prev) => {
        if (prev.length >= streamingDesc.length) return prev;
        const nextLen = Math.min(prev.length + 3, streamingDesc.length);
        return streamingDesc.slice(0, nextLen);
      });
    }, 15);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, [streamingDesc]);

  const Loader = ({ label }) => (
    <div className="flex justify-center py-6">
      <div className="glass px-6 py-3 rounded-xl shadow-xl flex items-center gap-3">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-[#b95c50] animate-bounce [animation-delay:-0.2s]" />
          <span className="w-2 h-2 rounded-full bg-[#f97373] animate-bounce" />
          <span className="w-2 h-2 rounded-full bg-[#fbbf9c] animate-bounce [animation-delay:0.2s]" />
        </div>
        <span className="text-sm font-semibold text-[#b95c50]">
          {label}…
        </span>
      </div>
    </div>
  );

  // BOT
  const handleBotSend = () => {
    if (!botInput.trim()) return;

    const userText = botInput.trim();

    setBotMessages((prev) => [
      ...prev,
      { from: "user", text: userText },
      {
        from: "bot",
        text: "Thanks for your question! (Connect backend AI later).",
      },
    ]);

    setBotInput("");
  };

  const handleBotInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleBotSend();
    }
  };

  // DOWNLOAD PDF
  const handleDownloadPDF = () => {
    const content = streamingDesc || displayedText || "Story is still loading...";
    const doc = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });

    const margin = 40;
    const pageWidth = doc.internal.pageSize.getWidth();
    const textWidth = pageWidth - margin * 2;

    doc.setFont("Helvetica", "bold");
    doc.setFontSize(16);
    doc.text(decodedEvent, margin, 50);

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(12);

    const lines = doc.splitTextToSize(content, textWidth);
    doc.text(lines, margin, 80);

    const fileName =
      decodedEvent.replace(/[^\w\d]+/g, "_").toLowerCase() + "_story.pdf";
    doc.save(fileName);
  };

  // UI
  return (
    <div className="min-h-screen w-screen overflow-x-hidden flex flex-col items-center 
bg-gradient-to-br from-[#f5cac3] via-[#f7d7d2] to-[#fdeceb] pb-16">

      {/* NAVBAR */}
      <header
        className="glass fixed top-4 left-1/2 -translate-x-1/2
                   w-[92%] md:w-[80%] lg:w-[60%]
                   px-5 py-3 rounded-2xl shadow-xl z-50
                   flex items-center justify-between animate-fade-down"
      >
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-1.5 bg-[#b95c50] text-white rounded-full shadow-md hover:opacity-90 transition text-sm"
        >
          ← Back
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-[#b95c50]/70">
            Historical Story
          </span>
          <h1 className="text-xs md:text-sm font-extrabold text-[#b95c50] line-clamp-1">
            {decodedEvent}
          </h1>
        </div>

        {/* TABS */}
        <div className="flex items-center gap-3">
          {["description", "audio", "images", "videos"].map((section) => {
            const labelMap = {
              description: "Story",
              audio: "Audio",
              images: "Images",
              videos: "Videos",
            };

            const isActive = activeSection === section;

            return (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className="relative px-1 py-0 text-[13px] md:text-sm font-semibold 
                  text-[#b95c50] transition bg-transparent border-none shadow-none outline-0
                  hover:text-[#b95c50]/80
                  focus:outline-none focus-visible:outline-none"
              >
                {labelMap[section]}
                {isActive && (
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#b95c50] rounded-full"></span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="pt-28" />

      {/* TITLE */}
      <section className="w-full flex justify-center mb-8 px-4">
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#b95c50]/70 mb-1">
            Featured Historical Event
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-[#b95c50] via-[#f97373] to-[#fbbf9c] drop-shadow-sm">
            {decodedEvent}
          </h2>
        </div>
      </section>

      {/* MAIN CARD */}
      <div className="w-full flex justify-center px-4">
        <main className="relative w-[92%] md:w-[80%] lg:w-[60%] mx-auto">
          <div className="absolute -inset-2 bg-gradient-to-br from-[#f97373]/50 via-[#fbbf9c]/55 to-[#fdeceb]/60 blur-2xl opacity-80 -z-10" />

          <div className="glass rounded-[32px] shadow-[0_24px_80px_rgba(0,0,0,0.18)] px-6 md:px-10 py-8 md:py-10 animate-fade-up">
            
            {/* STORY */}
            {activeSection === "description" && (
              <div>
                <div className="w-full flex flex-col md:flex-row md:justify-between md:items-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-[#b95c50]">
                    📖 Story Explanation
                  </h2>
                  <button
                    onClick={handleDownloadPDF}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#b95c50] text-white text-xs md:text-sm shadow-md hover:opacity-90 transition"
                  >
                    ⬇️ Download Story as PDF
                  </button>
                </div>

                {loadingText ? (
                  <div className="w-full flex justify-center items-center mb-6">
                    <Loader label="Writing story" />
                  </div>
                ) : (
                  <div className="relative w-full mb-6">
                    <p className="text-black whitespace-pre-wrap leading-relaxed text-base md:text-lg tracking-wide text-justify">
                      {displayedText}
                    </p>
                    {displayedText.length < streamingDesc.length && (
                      <span className="inline-block w-1 h-5 bg-[#b95c50] ml-1 animate-caret" />
                    )}
                  </div>
                )}
              </div>
            )}

            {/* AUDIO */}
            {activeSection === "audio" && (
              <div className="w-full flex flex-col items-center transition-opacity duration-300">
                <h2 className="text-2xl md:text-3xl font-bold text-[#b95c50] mb-2 text-center">
                  🎧 Listen to the Story
                </h2>

                <p className="text-xs md:text-sm text-[#b95c50]/80 mb-6 text-center max-w-xl">
                  A rich, AI-generated narration of{" "}
                  <span className="font-semibold">{decodedEvent}</span>.
                </p>

                {loadingAudio && !audioURL && (
                  <div className="glass rounded-3xl px-8 py-6 shadow-lg">
                    <Loader label="Preparing audio" />
                  </div>
                )}

                {audioURL && (
                  <div className="mt-2 w-full max-w-xl">
                    <div className="rounded-3xl p-1 bg-gradient-to-r from-[#b95c50] via-[#f97373] to-[#fbbf9c] shadow-2xl">
                      <div className="glass rounded-[1.4rem] p-5 flex flex-col md:flex-row md:items-center gap-4">
                        <div className="w-20 h-24 md:w-24 md:h-28 rounded-2xl bg-gradient-to-br
                            from-[#b95c50] via-[#f97373] to-[#fbbf9c]
                            flex flex-col items-center justify-center text-white shadow-md">
                          <span className="text-3xl mb-1">🎵</span>
                          <span className="text-[9px] tracking-[0.2em] uppercase">AI</span>
                          <span className="text-[9px] tracking-[0.2em] uppercase">Story</span>
                        </div>

                        <div className="flex-1">
                          <p className="text-[10px] uppercase tracking-[0.25em] text-[#b95c50]/70 mb-1">
                            AI Audio Story
                          </p>
                          <p className="text-sm md:text-base font-semibold text-[#b95c50] mb-3">
                            {decodedEvent}
                          </p>

                          <audio src={audioURL} controls className="w-full rounded-xl" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {!loadingAudio && !audioURL && (
                  <p className="text-sm text-gray-600 mt-4 text-center">
                    Audio could not be generated. Please try again.
                  </p>
                )}
              </div>
            )}

            {/* IMAGES — CLEAN PLACEHOLDER */}
            {activeSection === "images" && (
              <div className="flex flex-col items-center text-center">

                <h2 className="text-2xl md:text-3xl font-bold text-[#b95c50] mb-2">
                  🖼 Event Images
                </h2>

                <p className="text-sm text-[#b95c50]/80 mb-6 max-w-md">
                  Image generation is currently unavailable.  
                  This section will display AI-generated illustrations once enabled.
                </p>

                {/* NICE PLACEHOLDER CARD */}
                <div className="w-full flex justify-center">
                  <div
                    className="w-64 h-48 rounded-2xl bg-gradient-to-br 
                    from-[#f97373]/30 via-[#fbbf9c]/30 to-[#fdeceb]/40 
                    flex flex-col items-center justify-center shadow-lg"
                  >
                    <span className="text-5xl mb-2 text-[#b95c50]/70">🖼️</span>
                    <p className="text-[#b95c50]/80 text-sm">No images generated</p>
                  </div>
                </div>

              </div>
            )}

            {/* VIDEOS */}
            {activeSection === "videos" && (
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[#b95c50] mb-2">
                  🎥 Event Videos
                </h2>
                <p className="text-sm text-[#b95c50]/80 mb-6">
                  Add YouTube/hosted videos here.
                </p>

                <div className="space-y-4">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-2xl bg-gradient-to-br from-[#f97373]/40 via-[#fbbf9c]/50 to-[#fdeceb] flex flex-col items-center justify-center gap-2 text-xs text-[#b95c50] font-semibold shadow-md"
                    >
                      <span>Video Placeholder {i}</span>
                      <span className="text-[10px] text-[#b95c50]/70">
                        Replace with iframe
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* CHATBOT */}
      <div className="fixed bottom-6 right-6 z-50">
        {chatOpen && (
          <div className="glass w-80 md:w-96 p-4 rounded-2xl shadow-xl mb-3 animate-fade-up">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-10 rounded-full bg-[#b95c50] flex items-center justify-center text-white text-sm">
                🤖
              </span>
              <div>
                <p className="text-sm font-semibold text-[#b95c50]">
                  Story Assistant
                </p>
                <p className="text-[11px] text-[#b95c50]/70">
                  Ask anything about this event.
                </p>
              </div>
            </div>

            <div className="h-40 overflow-y-auto border border-[#f5cac3] rounded-xl p-2 mb-3 bg-white/60 text-[12px]">
              {botMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`mb-1 flex ${
                    msg.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <span
                    className={`px-2 py-1 rounded-xl max-w-[80%] ${
                      msg.from === "user"
                        ? "bg-[#b95c50] text-white"
                        : "bg-[#fdeceb] text-[#b95c50]"
                    }`}
                  >
                    {msg.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <textarea
                rows={1}
                value={botInput}
                onChange={(e) => setBotInput(e.target.value)}
                onKeyDown={handleBotInputKeyDown}
                placeholder="Type your question…"
                className="flex-1 resize-none text-xs rounded-xl border border-[#f5cac3] px-2 py-1 bg-white/70 focus:outline-none focus:ring-1 focus:ring-[#b95c50]"
              />
              <button
                onClick={handleBotSend}
                className="px-4 py-1.5 rounded-full bg-[#b95c50] text-white text-xs shadow-md hover:opacity-90 transition"
              >
                Send
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 bg-[#b95c50] rounded-full text-white text-xl flex justify-center items-center shadow-xl hover:scale-105 transition"
        >
          {chatOpen ? "✖" : "💬"}
        </button>
      </div>

      <style>{`
        .glass {
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(15px);
          border: 1px solid rgba(255,255,255,0.4);
        }
        @keyframes caretBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .animate-caret {
          animation: caretBlink 0.8s step-end infinite;
        }
      `}</style>
    </div>
  );
};

export default EventDetails;
