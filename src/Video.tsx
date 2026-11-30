import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
  spring,
  interpolate,
} from 'remotion';

// Karakter Kartun Pemandu Wisata Semarang
const CartoonGuide: React.FC<{
  mood?: 'wave' | 'point' | 'photo' | 'yum';
  scale?: number;
}> = ({ mood = 'wave', scale = 1 }) => {
  const frame = useCurrentFrame();

  // Animasi napas / memantul lembut
  const bounceY = Math.sin(frame * 0.15) * 8;
  // Animasi kedip mata setiap ~90 frame
  const isBlinking = frame % 90 > 84;
  // Animasi mulut berbicara
  const mouthOpen = Math.abs(Math.sin(frame * 0.35)) * 12 + 3;
  // Animasi lambaian tangan
  const waveAngle =
    mood === 'wave'
      ? Math.sin(frame * 0.25) * 22 - 20
      : mood === 'point'
      ? -45
      : -15;

  return (
    <div
      style={{
        transform: `translateY(${bounceY}px) scale(${scale})`,
        transformOrigin: 'bottom center',
      }}
    >
      <svg width="360" height="440" viewBox="0 0 360 440">
        {/* Bayangan bawah */}
        <ellipse cx="180" cy="425" rx="95" ry="14" fill="rgba(0,0,0,0.22)" />

        {/* Tangan Kiri (Melambai / Menunjuk) */}
        <g
          style={{
            transform: `rotate(${waveAngle}deg)`,
            transformOrigin: '115px 275px',
          }}
        >
          <rect x="45" y="260" width="75" height="28" rx="14" fill="#FDBA74" />
          <circle cx="45" cy="274" r="18" fill="#FDBA74" />
        </g>

        {/* Tangan Kanan */}
        <g
          style={{
            transform: `rotate(${mood === 'photo' ? -55 : 15}deg)`,
            transformOrigin: '245px 275px',
          }}
        >
          <rect x="240" y="260" width="75" height="28" rx="14" fill="#FDBA74" />
          <circle cx="315" cy="274" r="18" fill="#FDBA74" />
        </g>

        {/* Badan / Baju Batik Modern Merah-Emas */}
        <path
          d="M 105 255 C 105 235, 255 235, 255 255 L 270 405 L 90 405 Z"
          fill="#B91C1C"
        />
        {/* Motif Garis Emas Batik */}
        <path
          d="M 180 245 L 180 405 M 135 265 L 155 405 M 225 265 L 205 405"
          stroke="#FBBF24"
          strokeWidth="5"
          strokeDasharray="12 10"
        />
        {/* Kerah Baju */}
        <polygon points="150,242 180,275 210,242" fill="#FEF3C7" />

        {/* Leher */}
        <rect x="162" y="210" width="36" height="38" rx="12" fill="#FDBA74" />

        {/* Telinga */}
        <circle cx="102" cy="155" r="18" fill="#FDBA74" />
        <circle cx="258" cy="155" r="18" fill="#FDBA74" />

        {/* Kepala */}
        <rect x="105" y="75" width="150" height="150" rx="68" fill="#FED7AA" />

        {/* Pipi Merona */}
        <ellipse cx="132" cy="172" rx="14" ry="8" fill="#FB7185" opacity="0.55" />
        <ellipse cx="228" cy="172" rx="14" ry="8" fill="#FB7185" opacity="0.55" />

        {/* Blangkon Khas Jawa */}
        <path
          d="M 98 118 C 98 55, 262 55, 262 118 C 235 106, 125 106, 98 118 Z"
          fill="#78350F"
        />
        <path
          d="M 102 114 Q 180 96 258 114"
          stroke="#F59E0B"
          strokeWidth="8"
          fill="none"
        />
        <circle cx="180" cy="84" r="10" fill="#F59E0B" />

        {/* Alis */}
        <path
          d="M 130 128 Q 145 120 160 128"
          stroke="#451A03"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 200 128 Q 215 120 230 128"
          stroke="#451A03"
          strokeWidth="6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Mata */}
        {isBlinking ? (
          <>
            <line
              x1="133"
              y1="148"
              x2="157"
              y2="148"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line
              x1="203"
              y1="148"
              x2="227"
              y2="148"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="145" cy="148" r="11" fill="#1E293B" />
            <circle cx="149" cy="144" r="4" fill="#FFFFFF" />
            <circle cx="215" cy="148" r="11" fill="#1E293B" />
            <circle cx="219" cy="144" r="4" fill="#FFFFFF" />
          </>
        )}

        {/* Hidung */}
        <path
          d="M 176 155 Q 185 168 175 172"
          stroke="#EA580C"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Mulut Berbicara / Senyum */}
        <ellipse cx="180" cy="192" rx="18" ry={mouthOpen} fill="#991B1B" />
        <path
          d="M 164 190 Q 180 196 196 190"
          stroke="#FFFFFF"
          strokeWidth="4"
          fill="none"
        />

        {/* Kamera Kartun saat Scene Kota Lama */}
        {mood === 'photo' && (
          <g transform="translate(225, 195)">
            <rect x="0" y="10" width="84" height="56" rx="12" fill="#1E293B" />
            <rect x="24" y="0" width="36" height="14" rx="5" fill="#475569" />
            <circle cx="42" cy="38" r="18" fill="#38BDF8" stroke="#E2E8F0" strokeWidth="5" />
            <circle cx="70" cy="22" r="5" fill="#FACC15" />
          </g>
        )}
      </svg>
    </div>
  );
};

// Kotak Dialog Kartun
const SpeechBubble: React.FC<{ title: string; subtitle: string; accent: string }> = ({
  title,
  subtitle,
  accent,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 120 } });

  return (
    <div
      style={{
        transform: `scale(${pop})`,
        backgroundColor: '#FFFFFF',
        borderRadius: 36,
        padding: '36px 44px',
        width: '86%',
        boxShadow: '0 20px 50px rgba(0,0,0,0.28)',
        borderBottom: `12px solid ${accent}`,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          fontSize: 48,
          fontWeight: 900,
          color: '#0F172A',
          fontFamily: 'sans-serif',
          marginBottom: 14,
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 34,
          fontWeight: 600,
          color: '#475569',
          fontFamily: 'sans-serif',
          lineHeight: 1.4,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

// ADEGAN 1: INTRO KOTA SEMARANG (0 - 8 detik | frame 0 - 240)
const SceneIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const cloudX = interpolate(frame, [0, 240], [-100, 120]);

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0284C7 0%, #38BDF8 55%, #FDE68A 100%)',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 110,
        paddingBottom: 60,
      }}
    >
      {/* Matahari & Awan Kartun */}
      <div
        style={{
          position: 'absolute',
          top: 90,
          right: 110,
          width: 140,
          height: 140,
          borderRadius: '50%',
          backgroundColor: '#FACC15',
          boxShadow: '0 0 60px #FDE047',
        }}
      />
      <svg
        width="900"
        height="180"
        style={{ position: 'absolute', top: 140, transform: `translateX(${cloudX}px)` }}
      >
        <g fill="rgba(255,255,255,0.85)">
          <circle cx="150" cy="90" r="45" />
          <circle cx="200" cy="80" r="55" />
          <circle cx="255" cy="92" r="42" />
          <circle cx="620" cy="65" r="38" />
          <circle cx="665" cy="58" r="48" />
          <circle cx="710" cy="68" r="36" />
        </g>
      </svg>

      {/* Badge Atas */}
      <div
        style={{
          backgroundColor: '#DC2626',
          color: '#FFFFFF',
          padding: '14px 36px',
          borderRadius: 50,
          fontSize: 32,
          fontWeight: 800,
          fontFamily: 'sans-serif',
          letterSpacing: 2,
          zIndex: 2,
        }}
      >
        JELAJAH NUSANTARA
      </div>

      {/* Ilustrasi Tugu Muda Semarang */}
      <svg width="800" height="440" viewBox="0 0 800 440" style={{ zIndex: 2 }}>
        {/* Bukit / Taman */}
        <ellipse cx="400" cy="420" rx="380" ry="45" fill="#15803D" />
        {/* Alas Tugu Muda */}
        <rect x="270" y="365" width="260" height="35" rx="8" fill="#E2E8F0" />
        <rect x="310" y="330" width="180" height="35" rx="6" fill="#CBD5E1" />
        {/* Pilar Tugu Muda */}
        <polygon points="365,330 435,330 412,95 388,95" fill="#F8FAFC" />
        <polygon points="400,330 435,330 412,95 400,95" fill="#CBD5E1" />
        {/* Puncak Lilin Api */}
        <path d="M 388 95 Q 400 40 412 95 Z" fill="#F59E0B" />
      </svg>

      <SpeechBubble
        title="Halo, Sugeng Rawuh di Semarang!"
        subtitle="Yuk keliling kota penuh sejarah, budaya, dan kuliner legendaris Jawa Tengah!"
        accent="#DC2626"
      />

      <CartoonGuide mood="wave" scale={1.05} />
    </AbsoluteFill>
  );
};

// ADEGAN 2: LAWANG SEWU (8 - 17 detik | frame 240 - 510)
const SceneLawangSewu: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #7C2D12 0%, #EA580C 50%, #FED7AA 100%)',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 110,
        paddingBottom: 60,
      }}
    >
      <div
        style={{
          backgroundColor: '#FEF3C7',
          color: '#9A3412',
          padding: '14px 36px',
          borderRadius: 50,
          fontSize: 32,
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        1. IKON SEJARAH
      </div>

      {/* Ilustrasi Gedung Lawang Sewu */}
      <svg width="920" height="430" viewBox="0 0 920 430">
        {/* Tanah */}
        <rect x="40" y="390" width="840" height="30" rx="15" fill="#166534" />
        {/* Badan Gedung Utama */}
        <rect x="110" y="160" width="700" height="230" fill="#FFFBEB" />
        {/* Atap Segitiga & Menara Kembar */}
        <polygon points="90,160 460,65 830,160" fill="#B91C1C" />
        <rect x="130" y="85" width="70" height="100" fill="#FFFBEB" />
        <polygon points="120,85 165,30 210,85" fill="#991B1B" />
        <rect x="720" y="85" width="70" height="100" fill="#FFFBEB" />
        <polygon points="710,85 755,30 800,85" fill="#991B1B" />
        {/* Deretan Pintu Lengkung (Lawang Sewu) */}
        {[150, 250, 350, 450, 550, 650, 730].map((xPos, idx) => (
          <g key={idx}>
            <path
              d={`M ${xPos} 390 L ${xPos} 305 A 22 22 0 0 1 ${xPos + 44} 305 L ${xPos + 44} 390 Z`}
              fill="#451A03"
            />
            <path
              d={`M ${xPos} 255 L ${xPos} 195 A 22 22 0 0 1 ${xPos + 44} 195 L ${xPos + 44} 255 Z`}
              fill="#78350F"
            />
          </g>
        ))}
      </svg>

      <SpeechBubble
        title="Lawang Sewu"
        subtitle="Bangunan megah berarsitektur Belanda dengan ratusan pintu tinggi yang ikonik!"
        accent="#EA580C"
      />

      <CartoonGuide mood="point" scale={1.02} />
    </AbsoluteFill>
  );
};

// ADEGAN 3: KOTA LAMA & GEREJA BLENDUK (17 - 26 detik | frame 510 - 780)
const SceneKotaLama: React.FC = () => {
  const frame = useCurrentFrame();
  // Efek kilatan kamera tiap 75 frame
  const flashOpacity = frame % 75 < 6 ? 0.75 : 0;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #1E3A8A 0%, #0D9488 60%, #CCFBF1 100%)',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 110,
        paddingBottom: 60,
      }}
    >
      {/* Flash Kamera */}
      <AbsoluteFill
        style={{
          backgroundColor: '#FFFFFF',
          opacity: flashOpacity,
          zIndex: 20,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          backgroundColor: '#FDE047',
          color: '#1E293B',
          padding: '14px 36px',
          borderRadius: 50,
          fontSize: 32,
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        2. LITTLE NETHERLAND
      </div>

      {/* Ilustrasi Gereja Blenduk Kota Lama */}
      <svg width="880" height="430" viewBox="0 0 880 430">
        <rect x="60" y="395" width="760" height="25" rx="12" fill="#334155" />
        {/* Kubah Tembaga Blenduk */}
        <path d="M 290 210 A 150 140 0 0 1 590 210 Z" fill="#B45309" />
        <rect x="425" y="45" width="30" height="35" fill="#FBBF24" />
        {/* Badan Bangunan Putih Klasik */}
        <rect x="240" y="210" width="400" height="185" fill="#F8FAFC" />
        {/* Pilar Depan */}
        <rect x="330" y="240" width="24" height="155" fill="#CBD5E1" />
        <rect x="395" y="240" width="24" height="155" fill="#CBD5E1" />
        <rect x="460" y="240" width="24" height="155" fill="#CBD5E1" />
        <rect x="525" y="240" width="24" height="155" fill="#CBD5E1" />
        {/* Lampu Jalan Antik */}
        <rect x="145" y="220" width="12" height="175" fill="#1E293B" />
        <circle cx="151" cy="210" r="22" fill="#FEF08A" />
      </svg>

      <SpeechBubble
        title="Kota Lama & Gereja Blenduk"
        subtitle="Spot foto estetik bernuansa Eropa klasik yang bikin serasa liburan di Belanda!"
        accent="#0D9488"
      />

      <CartoonGuide mood="photo" scale={1.02} />
    </AbsoluteFill>
  );
};

// ADEGAN 4: KULINER LUMPIA SEMARANG (26 - 35 detik | frame 780 - 1050)
const SceneKuliner: React.FC = () => {
  const frame = useCurrentFrame();
  const steamY = Math.sin(frame * 0.2) * 14;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #991B1B 0%, #D97706 55%, #FEF3C7 100%)',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 110,
        paddingBottom: 60,
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          color: '#B91C1C',
          padding: '14px 36px',
          borderRadius: 50,
          fontSize: 32,
          fontWeight: 800,
          fontFamily: 'sans-serif',
        }}
      >
        3. KULINER WAJIB COBA
      </div>

      {/* Ilustrasi Sepiring Lumpia Semarang */}
      <svg width="860" height="420" viewBox="0 0 860 420">
        {/* Uap Hangat */}
        <g
          transform={`translate(0, ${steamY})`}
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M 330 140 Q 310 100 335 65" />
          <path d="M 430 130 Q 450 90 425 55" />
          <path d="M 530 140 Q 510 100 535 65" />
        </g>

        {/* Piring Keramik */}
        <ellipse cx="430" cy="340" rx="310" ry="65" fill="#E2E8F0" />
        <ellipse cx="430" cy="330" rx="260" ry="48" fill="#FFFFFF" />

        {/* 3 Gulungan Lumpia Goreng Renyah */}
        <g transform="rotate(-12 360 270)">
          <rect x="240" y="235" width="230" height="65" rx="32" fill="#D97706" stroke="#92400E" strokeWidth="5" />
        </g>
        <g transform="rotate(8 470 280)">
          <rect x="350" y="245" width="235" height="65" rx="32" fill="#F59E0B" stroke="#92400E" strokeWidth="5" />
        </g>
        <g transform="rotate(-3 420 305)">
          <rect x="290" y="275" width="245" height="65" rx="32" fill="#EA580C" stroke="#7C2D12" strokeWidth="5" />
        </g>

        {/* Mangkuk Saus Kental & Cabai Rawit */}
        <ellipse cx="620" cy="315" rx="52" ry="26" fill="#451A03" />
        <path
          d="M 220 325 Q 250 305 280 330"
          stroke="#16A34A"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <SpeechBubble
        title="Lumpia Khas Semarang"
        subtitle="Kulit renyah berisi rebung gurih, paling pas disantap dengan saus kental & daun bawang!"
        accent="#D97706"
      />

      <CartoonGuide mood="wave" scale={1.02} />
    </AbsoluteFill>
  );
};

// ADEGAN 5: OUTRO AJAKAN WISATA (35 - 42 detik | frame 1050 - 1260)
const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 1 + Math.sin(frame * 0.25) * 0.04;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #0F172A 0%, #1E3A8A 55%, #0284C7 100%)',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: 140,
        paddingBottom: 70,
      }}
    >
      <div style={{ textAlign: 'center', padding: '0 50px' }}>
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            color: '#FACC15',
            fontFamily: 'sans-serif',
            marginBottom: 20,
          }}
        >
          KOTA SEMARANG
        </div>
        <div
          style={{
            fontSize: 38,
            fontWeight: 700,
            color: '#E0F2FE',
            fontFamily: 'sans-serif',
          }}
        >
          Sejarah • Budaya • Kuliner
        </div>
      </div>

      <SpeechBubble
        title="Kapan Nih ke Semarang?"
        subtitle="Save video ini buat bucket list liburanmu berikutnya ya! Matur nuwun!"
        accent="#2563EB"
      />

      <div
        style={{
          transform: `scale(${pulse})`,
          backgroundColor: '#FACC15',
          color: '#0F172A',
          padding: '22px 54px',
          borderRadius: 60,
          fontSize: 36,
          fontWeight: 900,
          fontFamily: 'sans-serif',
          boxShadow: '0 12px 30px rgba(250,204,21,0.45)',
        }}
      >
        LIKE & SHARE SEKARANG!
      </div>

      <CartoonGuide mood="wave" scale={1.08} />
    </AbsoluteFill>
  );
};

export const MyVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {/* Adegan 1: 0 - 8 detik */}
      <Sequence from={0} durationInFrames={240}>
        <SceneIntro />
      </Sequence>

      {/* Adegan 2: 8 - 17 detik */}
      <Sequence from={240} durationInFrames={270}>
        <SceneLawangSewu />
      </Sequence>

      {/* Adegan 3: 17 - 26 detik */}
      <Sequence from={510} durationInFrames={270}>
        <SceneKotaLama />
      </Sequence>

      {/* Adegan 4: 26 - 35 detik */}
      <Sequence from={780} durationInFrames={270}>
        <SceneKuliner />
      </Sequence>

      {/* Adegan 5: 35 - 42 detik */}
      <Sequence from={1050} durationInFrames={210}>
        <SceneOutro />
      </Sequence>
    </AbsoluteFill>
  );
};
