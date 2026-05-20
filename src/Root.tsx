import "./styles/global.css";
import { Composition, staticFile } from "remotion";
import { StarWarsCrawl } from "./components/StarWarsCrawl";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StarWarsCredits"
        component={StarWarsCrawl}
        durationInFrames={1200} // 20 วินาที ที่ 60fps
        fps={60}
        width={1920} // Full HD
        height={1080}
        defaultProps={{
          subtitle: "SPECIAL THANKS TO",
          dataSourceUrl: staticFile("supporters.json"),
        }}
      />
    </>
  );
};
