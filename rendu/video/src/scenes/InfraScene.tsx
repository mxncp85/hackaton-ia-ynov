import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FadeIn } from "../components/FadeIn";
import { colors } from "../theme";

const cards = [
  {
    icon: "🏗️",
    title: "INFRA",
    items: ["Ollama phi3-financial", "API : localhost:11434", "Modelfile sécurisé"],
  },
  {
    icon: "🌐",
    title: "DEV WEB",
    items: ["Interface Streamlit", "Chat temps réel", "Statut connexion"],
  },
  {
    icon: "🔒",
    title: "CYBER",
    items: ["Audit backdoor", "8/8 tests injection", "Dataset nettoyé"],
  },
];

export const InfraScene: React.FC = () => {
  const frame = useCurrentFrame();
  const lineWidth = interpolate(frame, [20, 60], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #f8fafc, ${colors.bg})`,
        fontFamily: "Segoe UI, system-ui, sans-serif",
        padding: 60,
        boxSizing: "border-box",
      }}
    >
      <FadeIn>
        <h2 style={{ fontSize: 42, margin: 0, color: colors.text }}>
          Architecture déployée
        </h2>
        <div
          style={{
            width: `${lineWidth}%`,
            height: 4,
            background: colors.accent,
            marginTop: 12,
            marginBottom: 40,
            borderRadius: 2,
          }}
        />
      </FadeIn>

      <div style={{ display: "flex", gap: 28, justifyContent: "center" }}>
        {cards.map((card, i) => (
          <FadeIn key={card.title} delay={15 + i * 12}>
            <div
              style={{
                width: 320,
                background: "white",
                borderRadius: 16,
                padding: 28,
                border: `1px solid ${colors.border}`,
                boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{card.icon}</div>
              <h3 style={{ fontSize: 24, margin: "0 0 16px", color: colors.text }}>
                {card.title}
              </h3>
              <ul style={{ margin: 0, paddingLeft: 18, color: colors.textMuted, lineHeight: 1.8 }}>
                {card.items.map((item) => (
                  <li key={item} style={{ fontSize: 15 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={55} style={{ marginTop: 48, textAlign: "center" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            background: colors.dark,
            color: "white",
            padding: "16px 32px",
            borderRadius: 12,
            fontSize: 18,
          }}
        >
          <span>Streamlit</span>
          <span style={{ opacity: 0.5 }}>→</span>
          <span>Ollama API</span>
          <span style={{ opacity: 0.5 }}>→</span>
          <span>phi3-financial</span>
        </div>
      </FadeIn>
    </AbsoluteFill>
  );
};
