import React from "react";
import { Composition } from "remotion";
import { Infografik, totalFrames } from "./Infografik";
import { VIDEO } from "./theme";
import type { VideoSpec } from "./types";
import { videos } from "./videos";
import { withVoice } from "./voice";
import { Cerita2D, cerita2dFrames } from "./cerita2d/Cerita2D";
import { cerita2dVideos } from "./cerita2d/videos";
import { SimpanEmasPreview } from "./simpan-emas/SimpanEmasPreview";
import { PREVIEW_FRAMES } from "./simpan-emas/data";

// Setiap video dalam src/videos/index.ts didaftarkan sebagai satu komposisi (id = nama render).
export const RemotionRoot: React.FC = () => (
  <>
    {videos.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={Infografik}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={totalFrames(v.scenes)}
        defaultProps={v}
        calculateMetadata={async ({ props }: { props: VideoSpec }) => {
          const voiced = await withVoice(props);
          return { durationInFrames: totalFrames(voiced.scenes), props: voiced };
        }}
      />
    ))}
    {/* Cara Simpan Emas PG: preview 15.8s (footage asal + cutaway + overlay) */}
    <Composition
      id="simpan-emas-preview"
      component={SimpanEmasPreview}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={PREVIEW_FRAMES}
    />
    {/* Gaya Cerita 2D bandingan (skill video-infografik-cerita-2d) */}
    {cerita2dVideos.map((v) => (
      <Composition
        key={v.id}
        id={v.id}
        component={Cerita2D}
        width={VIDEO.width}
        height={VIDEO.height}
        fps={VIDEO.fps}
        durationInFrames={cerita2dFrames(v.beats)}
        defaultProps={v}
      />
    ))}
  </>
);
