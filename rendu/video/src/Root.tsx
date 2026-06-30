import "./index.css";
import { Composition } from "remotion";
import { Presentation } from "./Presentation";
import { DURATION_FRAMES, FPS } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TechCorpPresentation"
        component={Presentation}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
