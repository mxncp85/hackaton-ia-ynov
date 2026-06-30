import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 25], [0, 1], {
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
        opacity,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 72, marginBottom: 20 }}>✅</div>
      <h2 style={{ fontSize: 52, margin: 0, fontWeight: 700 }}>
        Projet sécurisé et déployé
      </h2>
      <p style={{ fontSize: 24, color: "#cbd5e1", marginTop: 20 }}>
        http://localhost:8501
      </p>
      <p style={{ fontSize: 18, color: "#94a3b8", marginTop: 32 }}>
        TechCorp Industries — Hackathon IA Ynov 2026
      </p>
    </AbsoluteFill>
  );
};
