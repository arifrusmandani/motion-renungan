import React from 'react';
import { Composition, Still } from 'remotion';
import { CoverThumbnail } from './components/CoverThumbnail';
import {
  SceneComposition,
  type SceneCompositionProps,
} from './components/SceneComposition';
import { EPISODE_ANGKRINGAN_TENGAH_WENGI } from './data/episode-angkringan-tengah-wengi';
import { EPISODE_BAPAK_SUDAH_KENYANG } from './data/episode-bapak-sudah-kenyang';
import { EPISODE_CCTV_RUMAH_ORANG_LAIN } from './data/episode-cctv-rumah-orang-lain';
import { EPISODE_CERMIN_KONTRAKAN } from './data/episode-cermin-kontrakan';
import { EPISODE_CHAT_ISTRI_JAM_2 } from './data/episode-chat-istri-jam-2';
import { EPISODE_LAMPU_TERAS_IBU } from './data/episode-lampu-teras-ibu';
import { EPISODE_IBU_PURA_PURA_TAK_BISA_BACA } from './data/episode-ibu-pura-pura-tak-bisa-baca';
import { EPISODE_ISTRI_MAKAN_TERAKHIR } from './data/episode-istri-makan-terakhir';
import { EPISODE_BEKAL_DOA_IBU_TERMINAL } from './data/episode-bekal-doa-ibu-terminal';
import { EPISODE_DEMO } from './data/episode-demo';
import { EPISODE_FOTO_DUA_WAJAH } from './data/episode-foto-dua-wajah';
import { EPISODE_GAMELAN_TENGAH_WENGI } from './data/episode-gamelan-tengah-wengi';
import { EPISODE_HP_LAMA_KAKEK } from './data/episode-hp-lama-kakek';
import { EPISODE_KASET_SUARA_AYAH } from './data/episode-kaset-suara-ayah';
import { EPISODE_KEPALA_IKAN_IBU } from './data/episode-kepala-ikan-ibu';
import { EPISODE_KETUKAN_DINDING } from './data/episode-ketukan-dinding';
import { EPISODE_KETINDIHAN_REKAM_HP } from './data/episode-ketindihan-rekam-hp';
import { EPISODE_KOPI_AYAH } from './data/episode-kopi-ayah';
import { EPISODE_KURIR_SELALU_TELAT } from './data/episode-kurir-selalu-telat';
import { EPISODE_LIFT_LANTAI_13 } from './data/episode-lift-lantai-13';
import { Scene3DStage } from './scene3d/Scene3DStage';
import {
  CharacterStudioStill,
  type StudioRowProps,
} from './scene3d/CharacterStudioStill';
import { EPISODE_LINCAK_MBAH_KAKUNG } from './data/episode-lincak-mbah-kakung';
import { EPISODE_OJOL_JAM_3_PAGI } from './data/episode-ojol-jam-3-pagi';
import { EPISODE_PENJUAL_TISU } from './data/episode-penjual-tisu';
import { EPISODE_REKAN_PULANG_TEPAT_WAKTU } from './data/episode-rekan-pulang-tepat-waktu';
import { EPISODE_RUMAH_MASA_KECIL } from './data/episode-rumah-masa-kecil';
import { EPISODE_SAHABAT_HILANG_KABAR } from './data/episode-sahabat-hilang-kabar';
import { EPISODE_SATPAM_SELALU_MENYAPA } from './data/episode-satpam-selalu-menyapa';
import { EPISODE_SATU_JAS_HUJAN } from './data/episode-satu-jas-hujan';
import { EPISODE_SUAMI_DIAM_DI_MOTOR } from './data/episode-suami-diam-di-motor';
import { EPISODE_SEPATU_BARU_AYAH } from './data/episode-sepatu-baru-ayah';
import { EPISODE_SUARA_IBU_DAPUR } from './data/episode-suara-ibu-dapur';
import { EPISODE_TELEPON_IBU } from './data/episode-telepon-ibu';
import { EPISODE_TEMAN_NOLAK_NONGKRONG } from './data/episode-teman-nolak-nongkrong';
import { EPISODE_TRANSFERAN_KAKAK } from './data/episode-transferan-kakak';
import { EPISODE_VOICE_NOTE_IBU } from './data/episode-voice-note-ibu';
import { EPISODE_WELINGE_SIMBAH_SURUP } from './data/episode-welinge-simbah-surup';
import { calculateEpisodeDuration } from './data/episode.schema';
import { DESIGN_TOKENS } from './design/tokens';

const { width, height, fps } = DESIGN_TOKENS.canvas;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Still
        id="CoverPoster"
        component={({
          src,
          badge,
          line1,
          line2,
        }: {
          src: string;
          badge?: string;
          line1: string;
          line2: string;
        }) => (
          <CoverThumbnail
            config={{ src, badge, durationInFrames: 1 }}
            line1={line1}
            line2={line2}
          />
        )}
        width={width}
        height={height}
        defaultProps={{
          src: 'assets/suami-diam-di-motor/cover-bg.jpg',
          badge: 'EP 13 • RENUNGAN',
          line1: '15 MENIT DI MOTOR',
          line2: 'Sebelum Masuk Rumah',
        }}
      />
      <Still
        id="Ep26CoverBg"
        component={() => (
          <Scene3DStage
            durationInFrames={120}
            config={{
              set: 'jalanBanjirKurirDorongMotorV4',
              lighting: 'v4RainyRoadHeadlight',
              ep26MotorXFrom: -0.28,
              ep26MotorXTo: -0.28,
              ep26PushFrames: [0, 120],
              camFrom: [0.45, 1.56, 3.15],
              camTo: [0.45, 1.56, 3.15],
              lookFrom: [0.05, 1.15, -0.12],
              lookTo: [0.05, 1.15, -0.12],
              fov: 48,
              actorsV4: [
                {
                  id: 'kurir-cover-hero',
                  role: 'kurirPaket',
                  position: [0.18, 0, 0.3],
                  rotationY: Math.PI / 2 - 0.18,
                  scale: 1.0,
                  posture: 'stand',
                  action: 'walk',
                  walkFrom: [0.08, 0, 0.3],
                  walkFrames: [0, 120],
                  drippingWet: true,
                  mood: 'thoughtful',
                  headPitch: 0.14,
                  blinkOffset: 99,
                },
              ],
            }}
          />
        )}
        width={width}
        height={height}
      />
      <Still
        id="CharacterStudioSheet"
        component={({ variant }: StudioRowProps) => (
          <CharacterStudioStill variant={variant} />
        )}
        width={1600}
        height={640}
        defaultProps={{ variant: 'femaleHair' } satisfies StudioRowProps}
      />
      <Composition
        id={EPISODE_BEKAL_DOA_IBU_TERMINAL.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_BEKAL_DOA_IBU_TERMINAL)}
        defaultProps={{ episode: EPISODE_BEKAL_DOA_IBU_TERMINAL } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_ISTRI_MAKAN_TERAKHIR.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_ISTRI_MAKAN_TERAKHIR)}
        defaultProps={{ episode: EPISODE_ISTRI_MAKAN_TERAKHIR } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_IBU_PURA_PURA_TAK_BISA_BACA.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_IBU_PURA_PURA_TAK_BISA_BACA)}
        defaultProps={{ episode: EPISODE_IBU_PURA_PURA_TAK_BISA_BACA } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_LAMPU_TERAS_IBU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_LAMPU_TERAS_IBU)}
        defaultProps={{ episode: EPISODE_LAMPU_TERAS_IBU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_CHAT_ISTRI_JAM_2.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_CHAT_ISTRI_JAM_2)}
        defaultProps={{ episode: EPISODE_CHAT_ISTRI_JAM_2 } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KASET_SUARA_AYAH.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KASET_SUARA_AYAH)}
        defaultProps={{ episode: EPISODE_KASET_SUARA_AYAH } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SAHABAT_HILANG_KABAR.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SAHABAT_HILANG_KABAR)}
        defaultProps={{ episode: EPISODE_SAHABAT_HILANG_KABAR } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_RUMAH_MASA_KECIL.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_RUMAH_MASA_KECIL)}
        defaultProps={{ episode: EPISODE_RUMAH_MASA_KECIL } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SATPAM_SELALU_MENYAPA.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SATPAM_SELALU_MENYAPA)}
        defaultProps={{ episode: EPISODE_SATPAM_SELALU_MENYAPA } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KURIR_SELALU_TELAT.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KURIR_SELALU_TELAT)}
        defaultProps={{ episode: EPISODE_KURIR_SELALU_TELAT } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_LIFT_LANTAI_13.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_LIFT_LANTAI_13)}
        defaultProps={{ episode: EPISODE_LIFT_LANTAI_13 } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_REKAN_PULANG_TEPAT_WAKTU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_REKAN_PULANG_TEPAT_WAKTU)}
        defaultProps={{ episode: EPISODE_REKAN_PULANG_TEPAT_WAKTU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_CCTV_RUMAH_ORANG_LAIN.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_CCTV_RUMAH_ORANG_LAIN)}
        defaultProps={{ episode: EPISODE_CCTV_RUMAH_ORANG_LAIN } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_WELINGE_SIMBAH_SURUP.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_WELINGE_SIMBAH_SURUP)}
        defaultProps={{ episode: EPISODE_WELINGE_SIMBAH_SURUP } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_ANGKRINGAN_TENGAH_WENGI.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_ANGKRINGAN_TENGAH_WENGI)}
        defaultProps={{ episode: EPISODE_ANGKRINGAN_TENGAH_WENGI } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_TEMAN_NOLAK_NONGKRONG.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_TEMAN_NOLAK_NONGKRONG)}
        defaultProps={{ episode: EPISODE_TEMAN_NOLAK_NONGKRONG } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_LINCAK_MBAH_KAKUNG.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_LINCAK_MBAH_KAKUNG)}
        defaultProps={{ episode: EPISODE_LINCAK_MBAH_KAKUNG } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_GAMELAN_TENGAH_WENGI.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_GAMELAN_TENGAH_WENGI)}
        defaultProps={{ episode: EPISODE_GAMELAN_TENGAH_WENGI } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_OJOL_JAM_3_PAGI.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_OJOL_JAM_3_PAGI)}
        defaultProps={{ episode: EPISODE_OJOL_JAM_3_PAGI } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_PENJUAL_TISU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_PENJUAL_TISU)}
        defaultProps={{ episode: EPISODE_PENJUAL_TISU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_HP_LAMA_KAKEK.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_HP_LAMA_KAKEK)}
        defaultProps={{ episode: EPISODE_HP_LAMA_KAKEK } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KETUKAN_DINDING.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KETUKAN_DINDING)}
        defaultProps={{ episode: EPISODE_KETUKAN_DINDING } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SUAMI_DIAM_DI_MOTOR.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SUAMI_DIAM_DI_MOTOR)}
        defaultProps={{ episode: EPISODE_SUAMI_DIAM_DI_MOTOR } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SATU_JAS_HUJAN.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SATU_JAS_HUJAN)}
        defaultProps={{ episode: EPISODE_SATU_JAS_HUJAN } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_BAPAK_SUDAH_KENYANG.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_BAPAK_SUDAH_KENYANG)}
        defaultProps={{ episode: EPISODE_BAPAK_SUDAH_KENYANG } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KEPALA_IKAN_IBU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KEPALA_IKAN_IBU)}
        defaultProps={{ episode: EPISODE_KEPALA_IKAN_IBU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SEPATU_BARU_AYAH.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SEPATU_BARU_AYAH)}
        defaultProps={{ episode: EPISODE_SEPATU_BARU_AYAH } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KETINDIHAN_REKAM_HP.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KETINDIHAN_REKAM_HP)}
        defaultProps={{ episode: EPISODE_KETINDIHAN_REKAM_HP } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_CERMIN_KONTRAKAN.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_CERMIN_KONTRAKAN)}
        defaultProps={{ episode: EPISODE_CERMIN_KONTRAKAN } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_SUARA_IBU_DAPUR.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_SUARA_IBU_DAPUR)}
        defaultProps={{ episode: EPISODE_SUARA_IBU_DAPUR } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_FOTO_DUA_WAJAH.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_FOTO_DUA_WAJAH)}
        defaultProps={{ episode: EPISODE_FOTO_DUA_WAJAH } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_VOICE_NOTE_IBU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_VOICE_NOTE_IBU)}
        defaultProps={{ episode: EPISODE_VOICE_NOTE_IBU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_TRANSFERAN_KAKAK.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_TRANSFERAN_KAKAK)}
        defaultProps={{ episode: EPISODE_TRANSFERAN_KAKAK } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_TELEPON_IBU.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_TELEPON_IBU)}
        defaultProps={{ episode: EPISODE_TELEPON_IBU } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_KOPI_AYAH.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_KOPI_AYAH)}
        defaultProps={{ episode: EPISODE_KOPI_AYAH } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
      <Composition
        id={EPISODE_DEMO.id}
        component={SceneComposition}
        width={width}
        height={height}
        fps={fps}
        durationInFrames={calculateEpisodeDuration(EPISODE_DEMO)}
        defaultProps={{ episode: EPISODE_DEMO } satisfies SceneCompositionProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: calculateEpisodeDuration(props.episode),
        })}
      />
    </>
  );
};
