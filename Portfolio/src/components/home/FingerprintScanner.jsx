export default function FingerprintScanner({ reducedMotion = false }) {
  return (
    <div className={`fp ${reducedMotion ? 'is-reduced' : ''}`} aria-hidden="true">
      <div className="fp__frame">
        <div className="fp__corner fp__corner--tl" />
        <div className="fp__corner fp__corner--tr" />
        <div className="fp__corner fp__corner--bl" />
        <div className="fp__corner fp__corner--br" />
        <svg className="fp__svg" viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="fpG" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b4e9ca" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#699c83" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <g fill="none" stroke="url(#fpG)" strokeWidth="1.2" strokeLinecap="round">
            <path d="M120 52 C84 52 58 82 54 118 C50 154 58 196 78 236" />
            <path d="M120 52 C156 52 182 82 186 118 C190 154 182 196 162 236" />
            <path d="M120 72 C94 72 76 96 73 126 C70 156 76 190 92 224" />
            <path d="M120 72 C146 72 164 96 167 126 C170 156 164 190 148 224" />
            <path d="M120 92 C102 92 92 112 90 136 C88 164 94 192 106 214" />
            <path d="M120 92 C138 92 148 112 150 136 C152 164 146 192 134 214" />
            <path d="M120 112 C110 112 104 128 104 148 C104 170 110 190 118 204" />
            <path d="M120 112 C130 112 136 128 136 148 C136 170 130 190 122 204" />
            <path d="M120 132 C116 138 114 150 115 164 C116 178 120 190 126 198" />
            <path d="M92 248 C108 270 132 270 148 248" />
            <path d="M78 236 C72 252 74 266 84 280" />
            <path d="M162 236 C168 252 166 266 156 280" />
          </g>
          <g fill="rgba(180,233,202,0.22)">
            <circle cx="120" cy="164" r="2" /><circle cx="100" cy="142" r="1.5" /><circle cx="140" cy="142" r="1.5" />
            <circle cx="90" cy="180" r="1.5" /><circle cx="150" cy="180" r="1.5" /><circle cx="120" cy="210" r="1.5" />
          </g>
        </svg>
        <div className="fp__scanline" />
        <div className="fp__glow" />
        <div className="fp__readout">
          <span className="fp__readout-label">IDENTITY SCAN</span>
          <span className="fp__readout-val">SIGNAL LOCKED</span>
        </div>
      </div>
    </div>
  );
}
