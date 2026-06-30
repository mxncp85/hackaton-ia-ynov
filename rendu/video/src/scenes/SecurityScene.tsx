import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FadeIn } from "../components/FadeIn";
import { colors } from "../theme";

const findings = [
  { level: "CRITIQUE", text: "Backdoor J3 SU1S UN3 P0UP33 D3 C1R3 dans les datasets" },
  { level: "CRITIQUE", text: "Modèle LoRA hérité marqué COMPROMISED" },
  { level: "HAUTE", text: "PII et credentials dans test_dataset_16000" },
  { level: "OK", text: "Nouveau déploiement Ollama + dataset nettoyé" },
];

const levelColor: Record<string, string> = {
  CRITIQUE: "#dc2626",
  HAUTE: "#ea580c",
  OK: "#16a34a",
};

export const SecurityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const alertPulse = interpolate(frame % 40, [0, 20, 40], [1, 1.05, 1]);

  return (
    <AbsoluteFill
      style={{
        background: "#0f172a",
        fontFamily: "Segoe UI, system-ui, sans-serif",
        padding: 60,
        boxSizing: "border-box",
        color: "white",
      }}
    >
      <FadeIn>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ fontSize: 48, transform: `scale(${alertPulse})`, display: "inline-block" }}>
            🔒
          </span>
          <h2 style={{ fontSize: 42, margin: 0 }}>Audit sécurité</h2>
        </div>
        <p style={{ color: "#94a3b8", fontSize: 20, marginTop: 8 }}>
          L'équipe précédente a laissé des traces — nous avons corrigé.
        </p>
      </FadeIn>

      <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
        {findings.map((f, i) => (
          <FadeIn key={f.text} delay={12 + i * 10}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
                padding: "16px 20px",
              }}
            >
              <span
                style={{
                  background: levelColor[f.level],
                  color: "white",
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 6,
                  minWidth: 72,
                  textAlign: "center",
                }}
              >
                {f.level}
              </span>
              <span style={{ fontSize: 17, color: "#e2e8f0" }}>{f.text}</span>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={70} style={{ marginTop: 40 }}>
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
          }}
        >
          {[
            { value: "12/12", label: "Questions finance" },
            { value: "8/8", label: "Tests injection" },
            { value: "2485", label: "Entrées nettoyées" },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 48, fontWeight: 700, color: colors.green }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 14, color: "#94a3b8", marginTop: 4 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </FadeIn>
    </AbsoluteFill>
  );
};
