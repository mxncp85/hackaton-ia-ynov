import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { ChatDemoScene } from "./scenes/ChatDemoScene";
import { InfraScene } from "./scenes/InfraScene";
import { IntroScene } from "./scenes/IntroScene";
import { OutroScene } from "./scenes/OutroScene";
import { SecurityScene } from "./scenes/SecurityScene";
import { DURATION_FRAMES } from "./theme";

export const Presentation: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Sequence durationInFrames={3 * fps} premountFor={fps}>
        <IntroScene />
      </Sequence>

      <Sequence from={3 * fps} durationInFrames={6 * fps} premountFor={fps}>
        <InfraScene />
      </Sequence>

      <Sequence from={9 * fps} durationInFrames={38 * fps} premountFor={fps}>
        <ChatDemoScene />
      </Sequence>

      <Sequence from={47 * fps} durationInFrames={18 * fps} premountFor={fps}>
        <SecurityScene />
      </Sequence>

      <Sequence from={65 * fps} durationInFrames={DURATION_FRAMES - 65 * fps} premountFor={fps}>
        <OutroScene />
      </Sequence>
    </AbsoluteFill>
  );
};
