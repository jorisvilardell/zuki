const fs = require('fs');

let content = fs.readFileSync('react/src/lib/Zuki.jsx', 'utf8');

const replacement = `const AccHelmet = ({ C }) => {
  const side = (
    <>
      <path d="M60 83 A 70 68 0 0 1 190 83 Z" fill={C.helmet}/>
      <path d="M120 83 A 70 68 0 0 1 190 83 Z" fill="rgba(0,0,0,0.1)"/> 
      <path d="M110 15 Q140 10 170 30" stroke="rgba(0,0,0,0.1)" strokeWidth="8" fill="none" strokeLinecap="round"/>
      <path d="M50 93 Q120 70 195 93 L 195 89 Q120 66 50 89 Z" fill={C.helmet}/>
    </>
  );
  return (
  <>
    <g className="zuk-acc-front">
      <path d="M55 83 A 75 68 0 0 1 205 83 Z" fill={C.helmet}/>
      <path d="M113 83 L113 16 Q130 8 147 16 L147 83 Z" fill={C.helmet}/>
      <path d="M113 83 L113 16 Q130 8 147 16 L147 83 Z" fill="rgba(255,255,255,0.15)"/>
      <path d="M113 83 L113 16" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none"/>
      <path d="M147 83 L147 16" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none"/>
      <path d="M80 83 Q80 50 92 38" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M180 83 Q180 50 168 38" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M42 93 Q130 83 218 93 A 7 7 0 0 0 218 79 Q130 69 42 79 A 7 7 0 0 0 42 93 Z" fill={C.helmet}/>
      <path d="M42 93 Q130 83 218 93 A 7 7 0 0 0 218 79 Q130 69 42 79 A 7 7 0 0 0 42 93 Z" fill="rgba(0,0,0,0.15)"/>
      <path d="M42 89 Q130 79 218 89 A 7 7 0 0 0 218 75 Q130 65 42 75 A 7 7 0 0 0 42 89 Z" fill={C.helmet}/>
    </g>
    <g className="zuk-acc-back">
      <path d="M55 83 A 75 68 0 0 1 205 83 Z" fill={C.helmet}/>
      <path d="M113 83 L113 16 Q130 8 147 16 L147 83 Z" fill={C.helmet}/>
      <path d="M113 83 L113 16 Q130 8 147 16 L147 83 Z" fill="rgba(255,255,255,0.15)"/>
      <path d="M113 83 L113 16" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none"/>
      <path d="M147 83 L147 16" stroke="rgba(0,0,0,0.1)" strokeWidth="2.5" fill="none"/>
      <path d="M42 89 Q130 79 218 89 L 218 93 Q130 83 42 93 Z" fill="rgba(0,0,0,0.15)"/>
      <path d="M42 85 Q130 75 218 85 L 218 89 Q130 79 42 89 Z" fill={C.helmet}/>
    </g>
    <g className="zuk-acc-side-right">{side}</g>
    <g className="zuk-acc-side-left" style={{ transform: 'scaleX(-1)', transformOrigin: '130px center' }}>{side}</g>
  </>
)};

const AccCap = ({ C }) => {
  const side = (
    <>
      <path d="M60 84 A65 58 0 0 1 190 84 Z" fill={C.helmet}/>
      <path d="M185 84 Q230 88 240 100 Q190 102 170 88 Z" fill={C.helmet}/>
      <path d="M170 88 Q190 102 240 100 Q235 106 180 105 Q165 95 170 88 Z" fill="rgba(0,0,0,0.1)"/>
      <path d="M125 26 Q120 50 110 84" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <path d="M125 26 Q160 45 180 84" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <circle cx="100" cy="50" r="2.5" fill="rgba(0,0,0,0.15)"/>
      <ellipse cx="125" cy="26" rx="5" ry="3" fill={C.helmet}/>
      <path d="M60 84 Q125 90 190 84" stroke="rgba(0,0,0,0.15)" strokeWidth="3" fill="none"/>
    </>
  );
  return (
  <>
    <g className="zuk-acc-front">
      <path d="M58 84 Q5 88 10 105 Q60 110 132 96 Z" fill={C.helmet}/>
      <path d="M10 105 Q15 111 65 112 Q125 102 132 96 Q60 110 10 105 Z" fill="rgba(0,0,0,0.1)"/>
      <path d="M58 84 A74 58 0 0 1 206 84 A 74 12 0 0 1 58 84 Z" fill={C.helmet}/>
      <path d="M132 26 Q132 55 132 96" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <path d="M132 26 Q90 45 70 88" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <path d="M132 26 Q174 45 194 88" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <circle cx="102" cy="50" r="2.5" fill="rgba(0,0,0,0.15)"/>
      <circle cx="162" cy="50" r="2.5" fill="rgba(0,0,0,0.15)"/>
      <path d="M58 84 A 74 12 0 0 0 206 84" stroke="rgba(0,0,0,0.15)" strokeWidth="3" fill="none"/>
      <ellipse cx="132" cy="26" rx="8" ry="4" fill={C.helmet}/>
      <path d="M124 26 A 8 4 0 0 0 140 26" stroke="rgba(0,0,0,0.15)" strokeWidth="1.5" fill="none"/>
    </g>
    <g className="zuk-acc-back">
      <path d="M58 84 A74 58 0 0 1 206 84 A 74 12 0 0 1 58 84 Z" fill={C.helmet}/>
      <path d="M100 84 A 32 20 0 0 1 164 84 Z" fill={C.body}/>
      <path d="M100 84 A 32 20 0 0 1 164 84 Z" fill="rgba(0,0,0,0.2)"/>
      <path d="M110 82 L 154 82" stroke={C.ink} strokeWidth="4" fill="none"/>
      <path d="M132 26 Q132 55 132 64" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <path d="M132 26 Q90 45 70 88" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <path d="M132 26 Q174 45 194 88" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none"/>
      <ellipse cx="132" cy="26" rx="8" ry="4" fill={C.helmet}/>
    </g>
    <g className="zuk-acc-side-right">{side}</g>
    <g className="zuk-acc-side-left" style={{ transform: 'scaleX(-1)', transformOrigin: '130px center' }}>{side}</g>
  </>
)};

const AccBeanie = ({ C }) => {
  const side = (
    <>
      <path d="M60 82 A65 60 0 0 1 190 82 Z" fill={C.helmet}/>
      <rect x="58" y="76" width="134" height="18" rx="9" fill={C.ink}/>
      <circle cx="120" cy="20" r="11" fill={C.ink}/>
    </>
  );
  return (
  <>
    <g className="zuk-acc-front">
      <path d="M54 82 A76 60 0 0 1 206 82 Z" fill={C.helmet}/>
      <rect x="50" y="76" width="160" height="18" rx="9" fill={C.ink}/>
      <circle cx="130" cy="20" r="11" fill={C.ink}/>
    </g>
    <g className="zuk-acc-back">
      <path d="M54 82 A76 60 0 0 1 206 82 Z" fill={C.helmet}/>
      <rect x="50" y="76" width="160" height="18" rx="9" fill={C.ink}/>
      <circle cx="130" cy="22" r="11" fill={C.ink}/>
    </g>
    <g className="zuk-acc-side-right">{side}</g>
    <g className="zuk-acc-side-left" style={{ transform: 'scaleX(-1)', transformOrigin: '130px center' }}>{side}</g>
  </>
)};

const AccHeadset = ({ C }) => {
  const side = (
    <>
      <path d="M130 16 A 60 70 0 0 1 180 86" stroke={C.ink} strokeWidth="14" fill="none" strokeLinecap="round"/>
      <rect x="170" y="78" width="34" height="46" rx="14" fill={C.ink}/>
      <path d="M200 116 Q220 150 180 162" stroke={C.ink} strokeWidth="9" fill="none" strokeLinecap="round"/>
      <circle cx="178" cy="164" r="9" fill={C.helmet}/>
    </>
  );
  return (
  <>
    <g className="zuk-acc-front">
      <path d="M58 86 A78 70 0 0 1 202 86" stroke={C.ink} strokeWidth="14" fill="none" strokeLinecap="round"/>
      <rect x="42" y="78" width="28" height="40" rx="12" fill={C.ink}/>
      <rect x="190" y="78" width="28" height="40" rx="12" fill={C.ink}/>
      <path d="M204 116 Q214 150 176 162" stroke={C.ink} strokeWidth="9" fill="none" strokeLinecap="round"/>
      <circle cx="174" cy="164" r="9" fill={C.helmet}/>
    </g>
    <g className="zuk-acc-back">
      <path d="M58 86 A78 70 0 0 1 202 86" stroke={C.ink} strokeWidth="14" fill="none" strokeLinecap="round"/>
      <rect x="42" y="78" width="28" height="40" rx="12" fill={C.ink}/>
      <rect x="190" y="78" width="28" height="40" rx="12" fill={C.ink}/>
    </g>
    <g className="zuk-acc-side-right">{side}</g>
    <g className="zuk-acc-side-left" style={{ transform: 'scaleX(-1)', transformOrigin: '130px center' }}>{side}</g>
  </>
)};

const AccParty = ({ C }) => {
  const side = (
    <>
      <path d="M120 6 L150 90 L80 90 Z" fill={C.helmet}/>
      <path d="M120 6 L140 46 L100 46 Z" fill={C.ink} opacity="0.18"/>
      <circle cx="120" cy="8" r="10" fill={C.ink}/>
    </>
  );
  return (
  <>
    <g className="zuk-acc-front">
      <path d="M130 6 L172 90 L88 90 Z" fill={C.helmet}/>
      <path d="M130 6 L150 46 L110 46 Z" fill={C.ink} opacity="0.18"/>
      <circle cx="130" cy="8" r="10" fill={C.ink}/>
    </g>
    <g className="zuk-acc-back">
      <path d="M130 6 L172 90 L88 90 Z" fill={C.helmet}/>
      <path d="M130 6 L150 46 L110 46 Z" fill={C.ink} opacity="0.18"/>
      <circle cx="130" cy="8" r="10" fill={C.ink}/>
      <path d="M88 90 Q 130 110 172 90" stroke="rgba(0,0,0,0.2)" strokeWidth="2" fill="none"/>
    </g>
    <g className="zuk-acc-side-right">{side}</g>
    <g className="zuk-acc-side-left" style={{ transform: 'scaleX(-1)', transformOrigin: '130px center' }}>{side}</g>
  </>
)};`;

const targetStart = content.indexOf('const AccHelmet = ({ C }) => (');
const targetEnd = content.indexOf(');', content.indexOf('const AccParty = ({ C }) => (')) + 2;

if (targetStart === -1 || targetEnd < targetStart) {
  console.log("Could not find the target range in Zuki.jsx");
  process.exit(1);
}

const newContent = content.substring(0, targetStart) + replacement + content.substring(targetEnd);
fs.writeFileSync('react/src/lib/Zuki.jsx', newContent);
console.log("Successfully patched Zuki.jsx!");
