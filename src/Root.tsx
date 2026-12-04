import React from "react";
import { Composition } from "remotion";
import { Infografik, totalFrames } from "./Infografik";
import { VIDEO } from "./theme";
import type { VideoSpec } from "./types";
import { videos } from "./videos";
import { withVoice } from "./voice";
import { Cerita2D, cerita2dFrames } from "./cerita2d/Cerita2D";
import { cerita2dVideos } from "./cerita2d/videos";
import { SimpanEmas, SimpanEmasWindow } from "./simpan-emas/SimpanEmas";
import { F, TOTAL_FRAMES } from "./simpan-emas/data";
import { KarakterSheet } from "./karakter/KarakterSheet";
import { KarakterSheetV2 } from "./karakter/KarakterSheetV2";
import { BandingEmas } from "./cerita2d/BandingEmas";
import { KarakterSheetJubah } from "./karakter/KarakterSheetJubah";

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
    {/* Cara Simpan Emas PG: 100% infografik + suara asal raw (tiada footage/karakter) */}
    <Composition
      id="simpan-emas"
      component={SimpanEmas}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={TOTAL_FRAMES}
    />
    {/* Preview pendek (tetingkap 15s, bermula di langkah 40.3s raw) */}
    <Composition
      id="simpan-emas-preview"
      component={SimpanEmasWindow}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={450}
      defaultProps={{ startFrame: F(40.2) }}
    />
    {/* Helaian rujukan karakter utama (kunci reka bentuk) */}
    <Composition id="karakter-sheet" component={KarakterSheet} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="karakter-sheet-v2" component={KarakterSheetV2} width={1920} height={1080} fps={30} durationInFrames={90} />
    <Composition id="karakter-sheet-jubah" component={KarakterSheetJubah} width={1920} height={1080} fps={30} durationInFrames={90} />
    {/* Babak bandingan 2D rata: watak pink atas jongkong 50 g vs watak hijau + 50 keping (rujukan ustaz) */}
    <Composition id="banding-emas" component={BandingEmas} width={VIDEO.width} height={VIDEO.height} fps={VIDEO.fps} durationInFrames={150} />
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
