import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const subtitleOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, 40], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${colors.gradientStart}, ${colors.gradientEnd})`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Segoe UI, system-ui, sans-serif",
        color: "white",
      }}
    >
      <div style={{ transform: `scale(${scale})`, textAlign: "center" }}>
        <div style={{ fontSize: 88, marginBottom: 16, opacity: titleOpacity }}>
          💰
        </div>
        <h1
          style={{
            fontSize: 64,
            fontWeight: 700,
            margin: 0,
            opacity: titleOpacity,
            letterSpacing: -1,
          }}
        >
          TechCorp Financial Assistant
        </h1>
        <p
          style={{
            fontSize: 28,
            marginTop: 20,
            opacity: subtitleOpacity,
            color: "#cbd5e1",
          }}
        >
          Challenge IA — Hackathon Ynov 2026
        </p>
        <p
          style={{
            fontSize: 20,
            marginTop: 12,
            opacity: subtitleOpacity,
            color: "#94a3b8",
          }}
        >
          Reprise du projet · Audit sécurité · Déploiement Ollama
        </p>
      </div>
    </AbsoluteFill>
  );
};
