import React, { useMemo } from 'react';
import { Easing, interpolate } from 'remotion';
import * as THREE from 'three';
import { DESIGN_TOKENS } from '../design/tokens';
import { Smartphone3D } from './PhoneAndRooms3D';
import { Stickman3D } from './Stickman3D';
import { getToonGradientMap, getWoodTexture } from './toonMaterials';

const OUTLINE = DESIGN_TOKENS.colors.atmosphere.toonOutline;

export type SleeperMode =
  | 'none'
  | 'paralyzedClosed'
  | 'paralyzedDarting'
  | 'sittingGasping'
  | 'watchingPhoneOnBed';

export type WardrobeMode =
  | 'closed'
  | 'creakingOpen'
  | 'openPeeking'
  | 'openNearMic';

/**
 * Tekstur jam meja digital LED merah ("03:15" / "22:45" / "03:20").
 */
const createAlarmClockTexture = (timeText: string): THREE.CanvasTexture => {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 112;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090C12';
  ctx.fillRect(0, 0, 256, 112);
  ctx.strokeStyle = '#263042';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 246, 102);

  ctx.fillStyle = '#FF3344';
  ctx.font = '900 64px Montserrat, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(timeText, 128, 78);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
};

/**
 * Sosok Bayangan Gelap Tinggi di dalam celah lemari / menunduk di dekat mikrofon HP meja!
 */
const WardrobeShadowEntity3D: React.FC<{
  mode: WardrobeMode;
  frame: number;
}> = ({ mode, frame }) => {
  if (mode === 'closed') return null;

  const pulse = 0.75 + 0.25 * Math.sin(frame * 0.18);
  const headTilt = 0.14 + Math.sin(frame * 0.05) * 0.05;

  // Saat mode 'openNearMic', bayangan melangkah keluar dari lemari mendekati sisi kanan meja belajar (2.3m dari kamera, memperlihatkan kepala & bahu utuh + kasur & jam 03:15 di kiri!)
  const isNearMic = mode === 'openNearMic';
  const pos: [number, number, number] = isNearMic
    ? [0.76, -0.66, -0.18]
    : [1.16, -0.62, -2.10];
  const rotY = isNearMic ? 0.28 : -0.24;
  const pitch = isNearMic ? 0.14 : 0.04;
  const entityScale = isNearMic ? 0.8 : 0.76;

  return (
    <group position={pos} rotation={[pitch, rotY, 0]} scale={entityScale}>
      {/* Tubuh siluet hitam pekat */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.27, 0.38, 1.52, 20]} />
        <meshBasicMaterial color="#04060B" />
      </mesh>
      {/* Rim biru-bulan jelas agar terbaca tajam di rekaman malam (Horror Visibility Gate!) */}
      <mesh position={[0, 0.55, 0]} scale={[1.07, 1.03, 1.07]}>
        <cylinderGeometry args={[0.27, 0.38, 1.52, 20]} />
        <meshBasicMaterial
          color="#5A84C2"
          transparent
          opacity={0.55}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Kepala siluet + 2 titik mata pucat dingin */}
      <group position={[0, 1.72, 0.06]} rotation={[0.06, 0, headTilt]}>
        <mesh>
          <sphereGeometry args={[0.44, 24, 20]} />
          <meshBasicMaterial color="#05070E" />
        </mesh>
        <mesh scale={1.07}>
          <sphereGeometry args={[0.44, 24, 20]} />
          <meshBasicMaterial
            color="#6B98D9"
            transparent
            opacity={0.62}
            side={THREE.BackSide}
          />
        </mesh>
        {/* Mata pucat dingin menatap lurus ke lensa HP / kasur */}
        <mesh position={[-0.14, 0.03, 0.42]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#F2F8FF" transparent opacity={0.96 * pulse} />
        </mesh>
        <mesh position={[0.14, 0.03, 0.42]}>
          <sphereGeometry args={[0.042, 12, 12]} />
          <meshBasicMaterial color="#F2F8FF" transparent opacity={0.96 * pulse} />
        </mesh>
      </group>
    </group>
  );
};

/**
 * Set 3D Kamar Kos "Ketindihan & Rekaman HP" (Episode 8):
 * - Kasur single di sisi kiri dengan animasi karakter tidur kaku (hanya bola mata melirik panik!) + selimut + ujung kasur melesak turun
 * - Nakas tengah dengan Jam Meja Digital LED Merah ("03:15")
 * - Lemari Kayu Tua 2 Pintu di sudut kanan-belakang dengan engsel pintu 3D yang bisa terbuka pelan sendiri!
 * - Meja Belajar di kanan-depan tempat HP disandarkan merekam ke arah kasur & lemari!
 */
export const SleepParalysisKosSet3D: React.FC<{
  frame: number;
  sleeperMode?: SleeperMode;
  wardrobeMode?: WardrobeMode;
  mattressSink?: boolean;
  deskPhoneProp?: boolean;
  clockText?: string;
}> = ({
  frame,
  sleeperMode = 'paralyzedDarting',
  wardrobeMode = 'closed',
  mattressSink = false,
  deskPhoneProp = true,
  clockText = '03:15',
}) => {
  const gradientMap = useMemo(() => getToonGradientMap(), []);
  const wood = useMemo(() => getWoodTexture(), []);
  const clockTex = useMemo(() => createAlarmClockTexture(clockText), [clockText]);

  // Sudut bukaan pintu lemari kayu (berengsel nyata!)
  const doorOpenAngle =
    wardrobeMode === 'closed'
      ? 0
      : wardrobeMode === 'creakingOpen'
        ? interpolate(frame, [8, 95], [0.02, 0.82], {
            easing: Easing.inOut(Easing.sin),
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 0.84;

  // Kedalaman ujung kasur melesak pelan saat ketindihan!
  const sinkAmount = mattressSink
    ? interpolate(frame, [6, 52], [0.02, 0.16], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  // Gerakan lirikan mata panik ke kiri-kanan & ke arah kaki kasur/lemari saat badan terkunci kaku!
  const panicEyeX =
    sleeperMode === 'paralyzedDarting' ? 0.18 + Math.sin(frame * 0.24) * 0.36 : 0;
  const panicEyeY = sleeperMode === 'paralyzedDarting' ? -0.34 : 0;
  const chestTightBreath = Math.sin(frame * 0.26) * 0.012;

  return (
    <group>
      {/* ==================== LANTAI, DINDING & CAHAYA BULAN JENDELA KISI ==================== */}
      <mesh position={[0, -0.82, 0.2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7.2, 6.6]} />
        <meshToonMaterial color="#26222C" gradientMap={gradientMap} />
      </mesh>
      {[-2.4, -1.2, 0, 1.2, 2.4].map((gx, i) => (
        <mesh key={`fgx-${i}`} position={[gx, -0.815, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.02, 6.6]} />
          <meshBasicMaterial color="#19161E" />
        </mesh>
      ))}
      {[-2.0, -0.8, 0.4, 1.6].map((gz, i) => (
        <mesh key={`fgz-${i}`} position={[0, -0.815, gz]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[7.2, 0.02]} />
          <meshBasicMaterial color="#19161E" />
        </mesh>
      ))}

      {/* Dinding belakang, kiri, kanan & plafon kamar kos malam (indigo-slate gelap) */}
      <mesh position={[0, 1.55, -2.75]} receiveShadow>
        <planeGeometry args={[7.2, 5.2]} />
        <meshToonMaterial color="#1D2536" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[-3.15, 1.55, 0.2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.6, 5.2]} />
        <meshToonMaterial color="#1A2232" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[3.15, 1.55, 0.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[6.6, 5.2]} />
        <meshToonMaterial color="#171E2C" gradientMap={gradientMap} />
      </mesh>
      <mesh position={[0, 3.88, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.2, 6.6]} />
        <meshToonMaterial color="#121722" gradientMap={gradientMap} />
      </mesh>

      {/* Jendela Kisi Bulan di Dinding Kiri (memancarkan sinar bulan dingin ke atas kasur!) */}
      <group position={[-3.08, 1.72, -0.65]} rotation={[0, Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[1.65, 1.55, 0.08]} />
          <meshBasicMaterial color="#0E1726" />
        </mesh>
        <mesh scale={[1.05, 1.05, 1]}>
          <boxGeometry args={[1.72, 1.62, 0.06]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        {[-0.52, -0.26, 0, 0.26, 0.52].map((by, idx) => (
          <mesh key={idx} position={[0, by, 0.05]} rotation={[0.35, 0, 0]}>
            <boxGeometry args={[1.54, 0.06, 0.02]} />
            <meshBasicMaterial color="#3A4B68" />
          </mesh>
        ))}
        <pointLight position={[0, 0.1, 0.65]} intensity={0.95} distance={6.5} color="#8FBDF0" />
      </group>

      {/* ==================== RANJANG KOS + KASUR + SELIMUT + KARAKTER TIDUR ==================== */}
      <group position={[-1.02, 0, -0.68]}>
        {/* Rangka kayu tempat tidur */}
        <mesh position={[0, -0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.62, 0.52, 2.74]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.54, 0]} scale={[1.02, 1.04, 1.02]}>
          <boxGeometry args={[1.62, 0.52, 2.74]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>

        {/* Sandaran kepala ranjang (Headboard) */}
        <mesh position={[0, 0.08, -1.32]} castShadow>
          <boxGeometry args={[1.66, 1.18, 0.14]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 0.08, -1.32]} scale={[1.02, 1.03, 1.08]}>
          <boxGeometry args={[1.66, 1.18, 0.14]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>

        {/* Kasur utama */}
        <mesh position={[0, -0.18, 0.03]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 0.28, 2.56]} />
          <meshToonMaterial color="#D6DFEA" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.18, 0.03]} scale={[1.02, 1.05, 1.01]}>
          <boxGeometry args={[1.5, 0.28, 2.56]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>

        {/* Bantal putih empuk */}
        <mesh position={[0, 0.02, -0.94]} scale={[1, 0.52, 0.78]} castShadow>
          <sphereGeometry args={[0.48, 22, 16]} />
          <meshToonMaterial color="#EEF4FC" gradientMap={gradientMap} />
        </mesh>

        {/* Selimut Biru-Teal Gelap (menyelimuti badan dari dada ke kaki saat terbaring) */}
        {sleeperMode === 'paralyzedClosed' || sleeperMode === 'paralyzedDarting' ? (
          <group position={[0, 0.06 + chestTightBreath, 0.28]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.48, 0.34, 1.68]} />
              <meshToonMaterial color="#203A4C" gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.02, 1.05, 1.02]}>
              <boxGeometry args={[1.48, 0.34, 1.68]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            {/* Lipatan kerah selimut putih-muda di dada */}
            <mesh position={[0, 0.16, -0.76]}>
              <boxGeometry args={[1.49, 0.08, 0.18]} />
              <meshToonMaterial color="#8FAEC4" gradientMap={gradientMap} />
            </mesh>
          </group>
        ) : (
          /* Selimut tersibak di bagian kaki kasur saat duduk bangun / berdiri */
          <mesh position={[0, 0.02, 0.68]} castShadow>
            <boxGeometry args={[1.48, 0.24, 0.96]} />
            <meshToonMaterial color="#203A4C" gradientMap={gradientMap} />
          </mesh>
        )}

        {/* EFEK HOROR VISIBILITY: Ujung selimut kasur melesak cekung (di permukaan atas selimut y=0.245!) */}
        {sinkAmount > 0 ? (
          <group position={[0.12, 0.245, 0.72]}>
            {/* Cekungan bayangan luas tanda beban berat menduduki ujung kasur */}
            <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.35, 0.95, 1]}>
              <circleGeometry args={[0.42, 28]} />
              <meshBasicMaterial
                color="#071019"
                transparent
                opacity={Math.min(0.88, sinkAmount * 5.2)}
              />
            </mesh>
            {/* Dua titik amblasan lutut/tangan + cincin kerutan kain selimut terang */}
            {[-0.22, 0.22].map((sx, idx) => (
              <group key={idx} position={[sx, 0.006, idx === 1 ? 0.05 : -0.03]}>
                <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.9, 1]}>
                  <circleGeometry args={[0.18, 22]} />
                  <meshBasicMaterial color="#03070C" />
                </mesh>
                <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1.18, 0.92, 1]}>
                  <ringGeometry args={[0.17, 0.22, 24]} />
                  <meshBasicMaterial
                    color="#8CC4F0"
                    transparent
                    opacity={Math.min(0.9, sinkAmount * 5.5)}
                  />
                </mesh>
              </group>
            ))}
          </group>
        ) : null}

        {/* KARAKTER TIDUR KAKU / DUDUK BANGUN DI ATAS KASUR */}
        {sleeperMode === 'paralyzedClosed' || sleeperMode === 'paralyzedDarting' ? (
          <group position={[0, -0.04, 0.58]} rotation={[-Math.PI / 2, 0, 0]} scale={0.8}>
            <Stickman3D
              role="mahasiswa"
              position={[0, 0, 0]}
              rotationY={0}
              mood={sleeperMode === 'paralyzedDarting' ? 'shock' : 'neutral'}
              armPose="sadDown"
              frame={sleeperMode === 'paralyzedClosed' ? 0 : frame}
              blinkOffset={99}
              forcedBlinkAt={sleeperMode === 'paralyzedClosed' ? -2 : undefined}
              eyeLookX={panicEyeX}
              eyeLookY={panicEyeY}
              showLegs={false}
            />
          </group>
        ) : null}

        {sleeperMode === 'sittingGasping' ? (
          <Stickman3D
            role="mahasiswa"
            position={[0, 0.08, -0.42]}
            rotationY={0.45}
            scale={0.84}
            mood="shock"
            armPose="claspHands"
            teary={true}
            frame={frame}
            blinkOffset={14}
            headPitch={0.08}
            showLegs={false}
          />
        ) : null}

        {sleeperMode === 'watchingPhoneOnBed' ? (
          <Stickman3D
            role="mahasiswa"
            position={[0, 0.08, -0.42]}
            rotationY={0.52}
            scale={0.84}
            mood="shock"
            armPose="scrollPhone"
            heldPhoneScreen="phoneRecordingStandby"
            phoneCyanGlow={true}
            teary={true}
            frame={frame}
            blinkOffset={99}
            headPitch={0.22}
            eyeLookY={-0.42}
            showLegs={false}
          />
        ) : null}
      </group>

      {/* ==================== NAKAS TENGAH + JAM MEJA DIGITAL MERAH ("03:15") ==================== */}
      <group position={[0.02, -0.52, -2.02]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.6, 0.52]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh scale={[1.04, 1.04, 1.04]}>
          <boxGeometry args={[0.62, 0.6, 0.52]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* Bodi Jam Digital LED */}
        <group position={[0, 0.4, 0.04]} rotation={[0, 0.12, 0]}>
          <mesh>
            <boxGeometry args={[0.46, 0.22, 0.14]} />
            <meshBasicMaterial color="#10141D" />
          </mesh>
          <mesh position={[0, 0, 0.072]}>
            <planeGeometry args={[0.42, 0.185]} />
            <meshBasicMaterial map={clockTex} />
          </mesh>
          <pointLight position={[0, 0.04, 0.25]} intensity={0.48} distance={2.2} color="#FF3848" />
        </group>
      </group>

      {/* ==================== LEMARI KAYU TUA 2 PINTU BERENGSEL 3D (SUDUT KANAN-BELAKANG) ==================== */}
      <group position={[1.18, 0.52, -2.02]} rotation={[0, -0.22, 0]}>
        {/* Rongga dalam lemari yang gelap gulita */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[1.36, 2.62, 0.68]} />
          <meshBasicMaterial color="#040509" />
        </mesh>
        {/* Dinding luar kiri, kanan, atas, bawah lemari kayu */}
        <mesh position={[-0.69, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 2.68, 0.74]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0.69, 0, 0]} castShadow>
          <boxGeometry args={[0.08, 2.68, 0.74]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, 1.34, 0.02]} castShadow>
          <boxGeometry args={[1.52, 0.12, 0.8]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -1.3, 0]} castShadow>
          <boxGeometry args={[1.48, 0.12, 0.76]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>

        {/* Pintu Kiri Lemari BERENGSEL NYATA (mengayun terbuka ke kiri sehingga celah gelap & sosok di dalamnya langsung terbuka ke arah kasur & kamera meja!) */}
        <group position={[-0.66, 0.02, 0.36]} rotation={[0, -doorOpenAngle, 0]}>
          <group position={[0.32, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.65, 2.52, 0.06]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.03, 1.01, 1.2]}>
              <boxGeometry args={[0.65, 2.52, 0.06]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            <mesh position={[0.24, 0, 0.05]}>
              <sphereGeometry args={[0.035, 10, 10]} />
              <meshBasicMaterial color="#B59352" />
            </mesh>
          </group>
        </group>

        {/* Pintu Kanan Lemari (sedikit renggang ikut bergerak) */}
        <group position={[0.66, 0.02, 0.36]} rotation={[0, doorOpenAngle * 0.35, 0]}>
          <group position={[-0.32, 0, 0]}>
            <mesh castShadow>
              <boxGeometry args={[0.65, 2.52, 0.06]} />
              <meshToonMaterial map={wood} gradientMap={gradientMap} />
            </mesh>
            <mesh scale={[1.03, 1.01, 1.2]}>
              <boxGeometry args={[0.65, 2.52, 0.06]} />
              <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
            </mesh>
            <mesh position={[-0.24, 0, 0.05]}>
              <sphereGeometry args={[0.035, 10, 10]} />
              <meshBasicMaterial color="#B59352" />
            </mesh>
          </group>
        </group>
      </group>

      {/* ENTITAS BAYANGAN DI DALAM CELAH LEMARI / DEKAT MIKROFON MEJA */}
      <WardrobeShadowEntity3D mode={wardrobeMode} frame={frame} />

      {/* ==================== MEJA BELAJAR + TUMPUKAN BUKU + HP PEREKAM (KANAN DEPAN) ==================== */}
      <group position={[1.45, 0, 1.38]} rotation={[0, -0.32, 0]}>
        {/* Daun meja kayu */}
        <mesh position={[0, -0.08, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.38, 0.08, 0.82]} />
          <meshToonMaterial map={wood} gradientMap={gradientMap} />
        </mesh>
        <mesh position={[0, -0.08, 0]} scale={[1.02, 1.25, 1.03]}>
          <boxGeometry args={[1.38, 0.08, 0.82]} />
          <meshBasicMaterial color={OUTLINE} side={THREE.BackSide} />
        </mesh>
        {/* 4 kaki meja */}
        {[
          [-0.6, -0.46, -0.34],
          [0.6, -0.46, -0.34],
          [-0.6, -0.46, 0.34],
          [0.6, -0.46, 0.34],
        ].map(([lx, ly, lz], idx) => (
          <mesh key={idx} position={[lx, ly, lz]}>
            <boxGeometry args={[0.07, 0.72, 0.07]} />
            <meshBasicMaterial color={OUTLINE} />
          </mesh>
        ))}

        {/* Tumpukan buku penyangga HP */}
        <mesh position={[-0.18, 0.03, 0.06]} castShadow>
          <boxGeometry args={[0.42, 0.14, 0.32]} />
          <meshToonMaterial color="#344B66" gradientMap={gradientMap} />
        </mesh>
        <mesh position={[-0.16, 0.14, 0.08]} rotation={[0, 0.12, 0]} castShadow>
          <boxGeometry args={[0.38, 0.1, 0.28]} />
          <meshToonMaterial color="#6B3A42" gradientMap={gradientMap} />
        </mesh>

        {/* Smartphone 3D disandarkan tegak: kamera belakang menghadap kasur, layar REC menghadap ke luar meja! */}
        {deskPhoneProp ? (
          <group position={[-0.22, 0.24, -0.06]} rotation={[-0.16, 0.38, 0]}>
            <Smartphone3D
              position={[0, 0, 0]}
              rotation={[0, 0, 0]}
              scale={0.48}
              screenMode="phoneRecordingStandby"
              frame={frame}
              endAtFrame={0}
            />
            <pointLight
              position={[0, 0.06, 0.22]}
              intensity={0.55}
              distance={2.6}
              color="#7CE0F4"
            />
          </group>
        ) : null}
      </group>
    </group>
  );
};
