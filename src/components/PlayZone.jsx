import { useEffect, useState } from "react";
import { speakText, stopSpeech } from "../utils/speech";

const ITEMS = [
  { icon: "🍌", name: "Banana peel", bin: "wet", hint: "Fruit scraps go in the wet bin!" },
  { icon: "📰", name: "Newspaper", bin: "dry", hint: "Paper goes in the dry bin!" },
  { icon: "🍎", name: "Apple core", bin: "wet", hint: "Fruit scraps go in the wet bin!" },
  { icon: "🥫", name: "Tin can", bin: "dry", hint: "Metal cans go in the dry bin!" },
  { icon: "🥕", name: "Carrot peel", bin: "wet", hint: "Vegetable scraps go in the wet bin!" },
  { icon: "📦", name: "Cardboard box", bin: "dry", hint: "Clean cardboard goes in the dry bin!" },
];

const buttonStyle = {
  border: "2px solid rgba(24, 53, 44, 0.14)",
  borderRadius: "999px",
  padding: "16px 26px",
  fontSize: "19px",
  fontWeight: "bold",
  cursor: "pointer",
  minHeight: "60px",
  fontFamily: "var(--font-display, inherit)",
  boxShadow: "0 5px 0 rgba(24, 53, 44, 0.14)",
};

export default function PlayZone() {
  const [level, setLevel] = useState(0);
  const [stars, setStars] = useState(0);
  const [message, setMessage] = useState("Help me sort this item!");
  const [answered, setAnswered] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  const item = ITEMS[level];
  const completed = level >= ITEMS.length;

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  function speak(text) {
    speakText(text, () => {
      setMessage("Read-aloud is not supported in this browser.");
    });
  }

  function chooseBin(bin) {
    if (!item || answered) return;

    setAnswered(true);

    if (bin === item.bin) {
      setStars((old) => old + 1);
      setMessage("Amazing! You found the right bin! ⭐");
      setCelebrate(true);
      speak("Amazing! You found the right bin!");
    } else {
      setMessage(`Good try! ${item.hint}`);
      setCelebrate(false);
      speak(`Good try! ${item.hint}`);
    }
  }

  function nextLevel() {
    setLevel((old) => old + 1);
    setAnswered(false);
    setCelebrate(false);
    setMessage("Help me sort this item!");
  }

  function restartGame() {
    stopSpeech();
    setLevel(0);
    setStars(0);
    setAnswered(false);
    setCelebrate(false);
    setMessage("Help me sort this item!");
  }

  return (
    <section
      id="play"
      className="playzone-section"
      aria-label="PlayZone Eco Hero Sorting Game"
      style={{
        padding: "36px 18px 56px",
        background: "#ffe8ed",
        scrollMarginTop: "92px",
      }}
    >
      <div
        className="container playzone-card"
        style={{
          maxWidth: "980px",
          padding: "46px 24px",
          textAlign: "center",
          borderRadius: "34px",
          color: "#18352c",
          background: "linear-gradient(135deg,#fff4b8,#ffe0ed,#d8f3ff)",
          border: "3px solid #ffffff",
          boxShadow: "0 18px 42px rgba(18, 38, 32, 0.1)",
          overflow: "hidden",
        }}
      >
        <style>{`
          @keyframes ecoBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes ecoPop {
            0% { transform: scale(.7); opacity: .4; }
            70% { transform: scale(1.08); }
            100% { transform: scale(1); opacity: 1; }
          }
          @keyframes ecoWiggle {
            0%, 100% { transform: rotate(0); }
            25% { transform: rotate(-4deg); }
            75% { transform: rotate(4deg); }
          }
          .eco-item { animation: ecoBounce 2s infinite; }
          .eco-pop { animation: ecoPop .35s ease-out; }
          .eco-wiggle { animation: ecoWiggle .45s ease-in-out 2; }
          .eco-bin { transition: transform .2s, box-shadow .2s; }
          .eco-bin:hover:not(:disabled) { transform: translateY(-5px) scale(1.03); }
          .eco-bin:focus-visible { outline: 4px solid #18352c; outline-offset: 4px; }
          @media (max-width: 768px) {
            .playzone-section { padding: 36px 16px !important; }
            .playzone-card { padding: 14px !important; border-radius: 24px !important; }
            .playzone-emoji-hero { font-size: 32px !important; }
            .playzone-title { font-size: 26px !important; margin: 6px 0 !important; }
            .playzone-subtitle { font-size: 15px !important; margin: 6px 0 14px !important; }
            .playzone-progress-box { padding: 14px !important; margin-bottom: 14px !important; font-size: 15px !important; }
            .playzone-emoji-fox { font-size: 38px !important; }
            .playzone-prompt { font-size: 15px !important; }
            .playzone-item-card { padding: 14px !important; margin: 12px auto !important; border-radius: 20px !important; }
            .eco-item { font-size: 56px !important; }
            .playzone-item-title { font-size: 18px !important; margin: 8px 0 10px !important; }
            .playzone-action-btn { min-height: 44px !important; padding: 10px 16px !important; font-size: 14px !important; }
            .playzone-bins-title { font-size: 18px !important; }
            .playzone-bins-row { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 10px !important; flex-wrap: nowrap !important; margin: 12px 0 !important; }
            .playzone-bin-btn { min-width: 0 !important; width: 100% !important; min-height: 44px !important; padding: 10px 16px !important; font-size: 15px !important; border-radius: 20px !important; }
            .playzone-bin-emoji { font-size: 28px !important; }
            .playzone-status { padding: 14px !important; font-size: 15px !important; min-height: 44px !important; }
            .playzone-complete-card { padding: 14px !important; }
            .playzone-emoji-trophy { font-size: 56px !important; }
            .playzone-complete-title { font-size: 26px !important; }
            .playzone-complete-text { font-size: 15px !important; }
          }
          @media (prefers-reduced-motion: reduce) {
            .eco-item, .eco-pop, .eco-wiggle { animation: none; }
            .eco-bin { transition: none; }
          }
        `}</style>

        <div className="playzone-emoji-hero" style={{ fontSize: "48px" }} aria-hidden="true">🌍🌱</div>

        <h2 className="playzone-title" style={{ fontSize: "clamp(28px,5vw,42px)", margin: "8px 0" }}>
          PlayZone: Eco Hero Adventure!
        </h2>

        <p className="playzone-subtitle" style={{ fontSize: "18px", margin: "8px 0 20px" }}>
          Sort each item into the right bin!
        </p>

        <div
          className="playzone-progress-box"
          style={{
            maxWidth: "440px",
            margin: "0 auto 24px",
            background: "rgba(255,255,255,.78)",
            borderRadius: "22px",
            padding: "14px 18px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
            <span>Level {Math.min(level + 1, ITEMS.length)} / {ITEMS.length}</span>
            <span>⭐ {stars}</span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={level}
            aria-valuemin={0}
            aria-valuemax={ITEMS.length}
            aria-label="PlayZone progress"
            style={{ height: "14px", background: "#e5e7eb", borderRadius: "20px", marginTop: "10px", overflow: "hidden" }}
          >
            <div
              style={{
                height: "100%",
                width: `${(level / ITEMS.length) * 100}%`,
                background: "#22c55e",
                borderRadius: "20px",
                transition: "width .4s",
              }}
            />
          </div>
        </div>

        {!completed ? (
          <>
            <div className="playzone-emoji-fox" style={{ fontSize: "55px" }} aria-hidden="true">🦊</div>
            <p className="playzone-prompt" style={{ fontSize: "19px", fontWeight: "bold" }}>
              Hello, little hero! Can you help me?
            </p>

            <div
              className="eco-pop playzone-item-card"
              style={{
                background: "white",
                borderRadius: "28px",
                padding: "24px",
                maxWidth: "390px",
                margin: "20px auto",
                boxShadow: "0 10px 26px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div className="eco-item" style={{ fontSize: "90px" }} role="img" aria-label={item.name}>
                {item.icon}
              </div>

              <h3 className="playzone-item-title" style={{ fontSize: "26px", margin: "10px 0 14px" }}>{item.name}</h3>

              <button
                type="button"
                className="eco-bin playzone-action-btn"
                style={{ ...buttonStyle, background: "#fef3c7" }}
                onClick={() => speak(`${item.name}. Which bin should it go in?`)}
              >
                🔊 Read to me
              </button>
            </div>

            <h3 className="playzone-bins-title" style={{ fontSize: "22px" }}>Choose the correct bin!</h3>

            <div className="playzone-bins-row" style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap", margin: "18px 0" }}>
              <button
                type="button"
                className="eco-bin playzone-bin-btn"
                style={{ ...buttonStyle, background: "#86efac", minWidth: "160px", padding: "20px 24px", borderRadius: "26px" }}
                onClick={() => chooseBin("wet")}
                disabled={answered}
                aria-label="Choose wet waste bin"
              >
                <div className="playzone-bin-emoji" style={{ fontSize: "42px" }} aria-hidden="true">🌱</div>
                Wet Bin
              </button>

              <button
                type="button"
                className="eco-bin playzone-bin-btn"
                style={{ ...buttonStyle, background: "#7dd3fc", minWidth: "160px", padding: "20px 24px", borderRadius: "26px" }}
                onClick={() => chooseBin("dry")}
                disabled={answered}
                aria-label="Choose dry waste bin"
              >
                <div className="playzone-bin-emoji" style={{ fontSize: "42px" }} aria-hidden="true">♻️</div>
                Dry Bin
              </button>
            </div>

            <div
              role="status"
              aria-live="polite"
              className={celebrate ? "eco-wiggle playzone-status" : "playzone-status"}
              style={{
                fontSize: "19px",
                fontWeight: "bold",
                minHeight: "56px",
                padding: "14px 18px",
                maxWidth: "460px",
                margin: "0 auto",
                borderRadius: "20px",
                background: celebrate ? "#dcfce7" : "rgba(255,255,255,.78)",
                border: celebrate ? "2px solid #16a34a" : "2px solid transparent",
              }}
            >
              {message}
            </div>

            {answered && (
              <button
                type="button"
                className="eco-bin playzone-action-btn"
                style={{ ...buttonStyle, background: "#facc15", marginTop: "16px" }}
                onClick={nextLevel}
              >
                {level === ITEMS.length - 1 ? "See my trophy 🏆" : "Next item ➜"}
              </button>
            )}
          </>
        ) : (
          <div className="eco-pop playzone-complete-card" style={{ padding: "25px" }}>
            <div className="playzone-emoji-trophy" style={{ fontSize: "90px" }} aria-hidden="true">🏆🎉</div>
            <h2 className="playzone-complete-title" style={{ fontSize: "32px" }}>You are an Eco Hero!</h2>
            <p className="playzone-complete-text" style={{ fontSize: "22px", margin: "10px 0" }}>
              You earned {stars} out of {ITEMS.length} stars!
            </p>
            <p className="playzone-complete-text" style={{ fontSize: "19px", marginBottom: "18px" }}>
              Thank you for helping our planet! 🌍
            </p>
            <button
              type="button"
              className="eco-bin playzone-action-btn"
              style={{ ...buttonStyle, background: "#facc15" }}
              onClick={restartGame}
            >
              🔄 Play Again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
