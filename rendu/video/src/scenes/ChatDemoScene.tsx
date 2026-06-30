import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

const QUESTION = "Qu'est-ce que le ratio P/E ?";
const ANSWER =
  "Le ratio P/E (Price-to-Earnings) compare le cours d'une action à son bénéfice par action. Un ratio élevé peut indiquer une valorisation optimiste du marché, tandis qu'un ratio bas peut signaler une action sous-évaluée.";

const Sidebar: React.FC<{ connected: boolean }> = ({ connected }) => (
  <div
    style={{
      width: 280,
      background: colors.bgSidebar,
      borderRight: `1px solid ${colors.border}`,
      padding: 24,
      height: "100%",
      boxSizing: "border-box",
    }}
  >
    <h2 style={{ fontSize: 18, margin: "0 0 16px", color: colors.text }}>
      État du serveur
    </h2>
    <div
      style={{
        background: connected ? colors.greenBg : "#fee2e2",
        color: connected ? "#155724" : "#991b1b",
        padding: "10px 12px",
        borderRadius: 8,
        fontSize: 13,
        lineHeight: 1.4,
        marginBottom: 24,
      }}
    >
      {connected
        ? "Connecté — phi3-financial via Ollama"
        : "Déconnecté"}
    </div>
    <h2 style={{ fontSize: 18, margin: "0 0 12px", color: colors.text }}>
      Paramètres
    </h2>
    <p style={{ fontSize: 13, color: colors.textMuted, margin: "4px 0" }}>
      Modèle : phi3-financial
    </p>
    <p style={{ fontSize: 13, color: colors.textMuted, margin: "4px 0" }}>
      API : localhost:11434
    </p>
  </div>
);

const ChatBubble: React.FC<{
  role: "user" | "assistant";
  text: string;
  visibleChars: number;
  time?: string;
}> = ({ role, text, visibleChars, time }) => (
  <div style={{ marginBottom: 20 }}>
    <div
      style={{
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        flexDirection: role === "user" ? "row-reverse" : "row",
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: role === "user" ? colors.accent : "#e2e8f0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          flexShrink: 0,
        }}
      >
        {role === "user" ? "👤" : "🤖"}
      </div>
      <div style={{ maxWidth: "75%" }}>
        <div
          style={{
            background: role === "user" ? colors.userBubble : colors.assistantBubble,
            border: `1px solid ${colors.border}`,
            borderRadius: 12,
            padding: "14px 18px",
            fontSize: 16,
            lineHeight: 1.55,
            color: colors.text,
          }}
        >
          {text.slice(0, visibleChars)}
          {visibleChars < text.length && (
            <span style={{ opacity: 0.5 }}>|</span>
          )}
        </div>
        {time && (
          <div
            style={{
              fontSize: 11,
              color: colors.textMuted,
              marginTop: 6,
              textAlign: role === "user" ? "right" : "left",
            }}
          >
            {time}
          </div>
        )}
      </div>
    </div>
  </div>
);

export const ChatDemoScene: React.FC = () => {
  const frame = useCurrentFrame();

  const uiOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const questionChars = Math.floor(
    interpolate(frame, [25, 70], [0, QUESTION.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const showAnswer = frame > 85;
  const answerChars = showAnswer
    ? Math.floor(
        interpolate(frame, [90, 200], [0, ANSWER.length], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      )
    : 0;

  const inputText =
    frame < 75
      ? QUESTION.slice(0, questionChars)
      : "";

  return (
    <AbsoluteFill
      style={{
        background: colors.bg,
        fontFamily: "Segoe UI, system-ui, sans-serif",
        opacity: uiOpacity,
      }}
    >
      <div style={{ display: "flex", height: "100%" }}>
        <Sidebar connected={frame > 10} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "32px 40px 16px" }}>
            <h1
              style={{
                fontSize: 36,
                margin: 0,
                color: colors.text,
                fontWeight: 700,
              }}
            >
              💰 TechCorp Financial Assistant
            </h1>
            <p style={{ color: colors.textMuted, marginTop: 8, fontSize: 15 }}>
              Assistant financier — connecté à Ollama (phi3-financial)
            </p>
          </div>

          <div
            style={{
              flex: 1,
              padding: "0 40px",
              overflow: "hidden",
            }}
          >
            {questionChars > 0 && (
              <ChatBubble
                role="user"
                text={QUESTION}
                visibleChars={questionChars}
                time="09:28:21"
              />
            )}
            {showAnswer && (
              <ChatBubble
                role="assistant"
                text={ANSWER}
                visibleChars={answerChars}
                time="09:28:45"
              />
            )}
          </div>

          <div style={{ padding: "16px 40px 32px" }}>
            <div
              style={{
                border: `2px solid ${frame < 75 ? colors.accent : colors.border}`,
                borderRadius: 12,
                padding: "14px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "#fafafa",
              }}
            >
              <span style={{ color: inputText ? colors.text : colors.textMuted, fontSize: 15 }}>
                {inputText || "Posez votre question financière..."}
              </span>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: questionChars > 0 && frame < 80 ? colors.accent : "#d1d5db",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "white",
                  fontSize: 18,
                }}
              >
                ↑
              </div>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
