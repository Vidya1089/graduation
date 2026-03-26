import { useEffect, useState, useRef } from "react";

const PHOTO_MAP = {
  "17555": "https://drive.google.com/thumbnail?id=1HEgoeORRx-NmmneawXuxOypbKVdn7H7D&sz=w400",
  "17776": "https://drive.google.com/thumbnail?id=1HJUntYbBZiQbPiD60ZiuxK38WJKlpYQ7&sz=w400",
  "17777": "https://drive.google.com/thumbnail?id=1i5Y3TfedeJBpF7SdtC1hcs4DZXwgqswa&sz=w400",
  "17778": "https://drive.google.com/thumbnail?id=1SyrjsQnexBiX7GJatYpFfVm4CzbgxuP4&sz=w400",
  "17779": "https://drive.google.com/thumbnail?id=1dMl9PumI8R3My0Q8OlbOHHZKiuP5aliI&sz=w400",
  "17780": "https://drive.google.com/thumbnail?id=1eJ-LJ-uXJMSJ1vpz2ENezXW-gBXPm1ak&sz=w400",
  "17781": "https://drive.google.com/thumbnail?id=1NbcOPDuz5gwPBlkZJeq6pCJXXZFjHwcz&sz=w400",
  "17782": "https://drive.google.com/thumbnail?id=1fbuMxWtdT36Wz87I-Z1fjwWjb0-3-2H_&sz=w400",
  "17783": "https://drive.google.com/thumbnail?id=1nFKCoCeXsaINV127NyZsIh19iVSOrfno&sz=w400",
  "17784": "https://drive.google.com/thumbnail?id=1WJBPe2aTSaHfQk1vq82hTD9chlqcEJxO&sz=w400",
  "17786": "https://drive.google.com/thumbnail?id=1-v84-S1ptMATgTT3CcHN_1JAa02WJnw2&sz=w400",
  "17787": "https://drive.google.com/thumbnail?id=1dSAt8pCG_KEb013M3WqR2hW0Rw5qOv0z&sz=w400",
  "17788": "https://drive.google.com/thumbnail?id=1H2fir4kF4FrdPr_9J3Lpttdkaa2lmcVZ&sz=w400",
  "17789": "https://drive.google.com/thumbnail?id=1zMDaTk366UdSFyUDZkKLQxgaGu1rPSaS&sz=w400",
  "17790": "https://drive.google.com/thumbnail?id=14elxQ3CJSS4YEs6MFWuJgiJ6qVNSqwgX&sz=w400",
  "17791": "https://drive.google.com/thumbnail?id=195wU8yAYEU8iCNxhr03CWDCUQnU1A00_&sz=w400",
  "17792": "https://drive.google.com/thumbnail?id=1EdLKIfGLN0kJTftBX1il7DvAFh40Sl7C&sz=w400",
  "17794": "https://drive.google.com/thumbnail?id=1LFsfVB1rVQYla4QFFiOnZ0inxw4melHu&sz=w400",
  "17795": "https://drive.google.com/thumbnail?id=1PHvRdRnVK3ockmxr5vAQ8W3MbHUoUCpJ&sz=w400",
  "17798": "https://drive.google.com/thumbnail?id=11kUZPuQ0RbeocBzMgTWi7mXUGwepaze-&sz=w400",
  "17800": "https://drive.google.com/thumbnail?id=10btfu4okJVThRxVoiyoHsgn6XEKA-dXH&sz=w400",
  "17802": "https://drive.google.com/thumbnail?id=1Cy3xTYeekrwRZd9Xz7NBaOO_hzWMCY3e&sz=w400",
  "17803": "https://drive.google.com/thumbnail?id=1fkmlvduVmL6QShKNkBXmlW1YSphPu4w7&sz=w400",
  "17804": "https://drive.google.com/thumbnail?id=1KLZOydYBePlUx9MabiLgZcZ4Ce7--2aL&sz=w400",
  "17806": "https://drive.google.com/thumbnail?id=17yHBMPj3u2mmylxPCIdvk00xCtmiI81i&sz=w400",
  "17807": "https://drive.google.com/thumbnail?id=1l4MKxNJqtopYrFC9TO7OHR2rJbvORftP&sz=w400",
  "17808": "https://drive.google.com/thumbnail?id=10D1ktudZhdNiaa06nveYOnG_L1-5i4C1&sz=w400",
  "17809": "https://drive.google.com/thumbnail?id=1z3fCPt7aHPrO96fK4-LwSkoORTpYFwAe&sz=w400",
  "17811": "https://drive.google.com/thumbnail?id=1i7P5Jo83_fJU2BOrFHXqLqEfpbPLNb7l&sz=w400",
  "17812": "https://drive.google.com/thumbnail?id=1F2lLD_5pNzvJSjnULNhwhMaq2dCK4BQx&sz=w400",
  "17813": "https://drive.google.com/thumbnail?id=1KDxA3UKrsN6bT2kgOwi0RuZtk0AHyxRt&sz=w400",
  "17814": "https://drive.google.com/thumbnail?id=1uMMhO2JaIKRZoMQ2zG3c0xygJ0I5-xsz&sz=w400",
  "17815": "https://drive.google.com/thumbnail?id=1CF9GbAZqBRD60NztYapcEDgLnL6qx8Tq&sz=w400",
  "17819": "https://drive.google.com/thumbnail?id=17D1r3-yUPJUO4hjSPSFoJK5juypUf4C5&sz=w400",
  "17820": "https://drive.google.com/thumbnail?id=1WZrHgsfsoos3ibKruuDzRfx7N6_5BmdB&sz=w400",
  "17821": "https://drive.google.com/thumbnail?id=18md0-IX8I-MYIx29BA-lFO7QrxNOXXZr&sz=w400",
  "17822": "https://drive.google.com/thumbnail?id=1SnxQ2Vu2Hiz60CuXmEF8cdziKsTqyIWS&sz=w400",
  "17824": "https://drive.google.com/thumbnail?id=1hdmrqNOwEW-01dBQ4924HVJNV5e5tgq8&sz=w400",
  "17826": "https://drive.google.com/thumbnail?id=16GN28cDrQ3INTEU-kIRy7EeLgvZ-8gts&sz=w400",
  "17827": "https://drive.google.com/thumbnail?id=12FCEUQLtnUlTm1WMnOqZoDgLMuBJgvzb&sz=w400",
  "17828": "https://drive.google.com/thumbnail?id=19Vwzv9emEhcE0xMwzSo7_LQWcwQc3ODW&sz=w400",
  "17834": "https://drive.google.com/thumbnail?id=1K0r21T1AOQFhLmTLZfTO3iGY12zuaVd_&sz=w400",
  "17835": "https://drive.google.com/thumbnail?id=1qpwxxRcAro2r2OT510LgzE-hHQhPr-Gr&sz=w400",
  "17837": "https://drive.google.com/thumbnail?id=18KkGmKELbB7rpqvvnxZGG3880he1If61&sz=w400",
  "17838": "https://drive.google.com/thumbnail?id=1Z0sbG4fGC4yj9u0BItTApmouf_lPEtGv&sz=w400",
  "17839": "https://drive.google.com/thumbnail?id=1QnhgXYoD2fsKqHR1gj0ebQAQRNytDeQS&sz=w400",
  "17840": "https://drive.google.com/thumbnail?id=12jN6ACJQm1k1iqm7nwBp3DrsxQ6n7YcO&sz=w400",
  "17841": "https://drive.google.com/thumbnail?id=1-ovlZ74t8yla2YBHCq1AtolcsqktRJpM&sz=w400",
  "17842": "https://drive.google.com/thumbnail?id=1lXwB87Dn8Q2L4NVEyQxnqgvk1KMG8N6x&sz=w400",
  "17843": "https://drive.google.com/thumbnail?id=16lUy7bi2veOz2cV55rKjnC5PG32GmiEq&sz=w400",
  "17844": "https://drive.google.com/thumbnail?id=1xd8NC5qs8qbcM2Bxk8WLDSx2N2iqn-4o&sz=w400",
  "17856": "https://drive.google.com/thumbnail?id=1gYp5wYyl3W06K8ds8-2eDXVqEdHYyBzr&sz=w400",
  // 17799 (Bervinsha A) and 17810 (Prashant Kumar) — no photo, will show initials
};

const candidates = [
  { id: "17555", name: "Nandyala Pallavi" },
  { id: "17776", name: "Prakash Hiregoudar" },
  { id: "17777", name: "Pratham Mittal" },
  { id: "17778", name: "Abhigyan" },
  { id: "17779", name: "Ananya Agnihothri" },
  { id: "17780", name: "Vikash Kumar" },
  { id: "17781", name: "Vidya Rao C A" },
  { id: "17782", name: "Prajwal K" },
  { id: "17783", name: "Thota Goutham" },
  { id: "17784", name: "Patrick Rozario" },
  { id: "17786", name: "Praveen Sukhadev Madik" },
  { id: "17787", name: "Adarsh" },
  { id: "17788", name: "Amaravadi Likhitha" },
  { id: "17789", name: "Jagadeesh R" },
  { id: "17790", name: "Roopitha G Nayak" },
  { id: "17791", name: "Nihal Shetty" },
  { id: "17792", name: "Adithya Kamath" },
  { id: "17794", name: "Peravali Srivaishnavi" },
  { id: "17795", name: "Jenso Jose" },
  { id: "17798", name: "Achyutha B P" },
  { id: "17799", name: "Bervinsha A" },
  { id: "17800", name: "Shreeshaa S" },
  { id: "17802", name: "Vaibhav Sharma" },
  { id: "17803", name: "Aarohi Vatsh" },
  { id: "17804", name: "Pratik Mahesh Motaphale" },
  { id: "17806", name: "Tisha" },
  { id: "17807", name: "Ayush Kumar Maharaj" },
  { id: "17808", name: "Himanshu" },
  { id: "17809", name: "Dev Narayan Prasad" },
  { id: "17810", name: "Prashant Kumar" },
  { id: "17811", name: "Prajwal P Kamath" },
  { id: "17812", name: "Deepthi K M" },
  { id: "17814", name: "Shivam Chaurasiya" },
  { id: "17815", name: "Jaya Sagar" },
  { id: "17819", name: "Sinchana Hegde" },
  { id: "17820", name: "Ananyaa Srinivasan" },
  { id: "17821", name: "Prithiviraj B G" },
  { id: "17822", name: "Baratam Durgaprasad" },
  { id: "17824", name: "Akkenapally Gayathri" },
  { id: "17826", name: "Himanshu" },
  { id: "17827", name: "G Raghurama Sharma" },
  { id: "17828", name: "Varun P K" },
  { id: "17834", name: "Jesswin Meril S" },
  { id: "17835", name: "Hariprasad M" },
  { id: "17837", name: "Varun Chengappa" },
  { id: "17838", name: "Atharvi Ravi Mahindrakar" },
  { id: "17839", name: "Hemanth Kumar Reddy" },
  { id: "17840", name: "Nikita A Sonnad" },
  { id: "17841", name: "Nithish A V" },
  { id: "17842", name: "Manoj Kumar Guttula" },
  { id: "17843", name: "Pranav S Bharadwaj" },
  { id: "17844", name: "Sujeet D Ghorpade" },
  { id: "17856", name: "Keerthi" },
];

const PLAYLIST = [
  {
    title: "How Far We've Come",
    artist: "Matchbox Twenty",
    src: "https://drive.google.com/uc?export=download&confirm=t&id=1o823w5Dgknan4Lty5UL0pdgU4mnVSDQD",
    loopStart: 0,
    loopEnd: 20,
  },
];

const PALETTES = [
  { bg: "#2B1A0E", accent: "#C47A3A", text: "#E8A86A" },
  { bg: "#0E1A2B", accent: "#3A7AC4", text: "#6AA8E8" },
  { bg: "#0E2B1A", accent: "#3AC47A", text: "#6AE8A8" },
  { bg: "#2B0E1A", accent: "#C43A7A", text: "#E86AA8" },
  { bg: "#1A2B0E", accent: "#7AC43A", text: "#A8E86A" },
  { bg: "#1A0E2B", accent: "#7A3AC4", text: "#A86AE8" },
  { bg: "#2B1A0A", accent: "#D4904A", text: "#F0B870" },
  { bg: "#0A1A2B", accent: "#4A90D4", text: "#70B8F0" },
];

function getPalette(id) {
  return PALETTES[parseInt(id) % PALETTES.length];
}
function getInitials(name) {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

// Build ordered list of URLs to try for a given candidate
function getPhotoUrls(id) {
  const base = PHOTO_MAP[id];
  if (!base) return [];
  const m = base.match(/[?&]id=([^&]+)/);
  if (!m) return [base];
  const fileId = m[1];
  return [
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w400`,
    `https://drive.google.com/thumbnail?id=${fileId}&sz=w800`,
    `https://lh3.googleusercontent.com/d/${fileId}=w400`,
  ];
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Cormorant+SC:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --gold: #C9A84C; --gold-light: #E8CC80; --gold-dark: #8B6914;
    --cream: #F5EDD8; --cream-dim: #C8B99A; --deep: #0D0A05;
    --text-primary: #EAE0CA; --text-secondary: #B8A882; --text-dim: #7A6A4E;
  }
  body { background: var(--deep); color: var(--text-primary); }

  /* ── AUDIO PLAYER ── */
  .audio-player {
    position: fixed; bottom: 28px; right: 28px; z-index: 9999;
    display: flex; flex-direction: column; align-items: flex-end;
    gap: 0; pointer-events: none;
  }
  .audio-panel {
    pointer-events: all;
    background: linear-gradient(145deg, rgba(13,10,5,0.97) 0%, rgba(26,19,6,0.97) 100%);
    border: 1px solid rgba(201,168,76,0.28);
    box-shadow: 0 0 0 1px rgba(201,168,76,0.07), 0 8px 40px rgba(0,0,0,0.75);
    width: 270px; overflow: hidden;
    transition: max-height 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease;
    max-height: 0; opacity: 0;
  }
  .audio-panel.open { max-height: 200px; opacity: 1; }
  .audio-panel-inner { padding: 18px 20px 16px; }
  .ap-eyebrow {
    font-family: 'Cormorant SC', serif; font-size: 9px;
    letter-spacing: 0.42em; color: var(--gold); opacity: 0.62; margin-bottom: 9px;
  }
  .ap-track {
    font-family: 'EB Garamond', serif; font-size: 15px; font-style: italic;
    color: var(--text-primary); line-height: 1.25; margin-bottom: 2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .ap-artist {
    font-family: 'Cormorant SC', serif; font-size: 10px;
    letter-spacing: 0.26em; color: var(--text-dim); margin-bottom: 14px;
  }
  .ap-progress-wrap {
    position: relative; height: 2px; background: rgba(201,168,76,0.12);
    margin-bottom: 14px; cursor: pointer;
  }
  .ap-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-light));
    box-shadow: 0 0 8px rgba(201,168,76,0.5); transition: width 0.5s linear;
  }
  .ap-controls { display: flex; align-items: center; gap: 10px; }
  .ap-play-btn {
    width: 34px; height: 34px;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold));
    border: none; cursor: pointer;
    clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
    display: flex; align-items: center; justify-content: center;
    color: #160E02; font-size: 13px;
    transition: all 0.25s ease; box-shadow: 0 4px 16px rgba(201,168,76,0.3); flex-shrink: 0;
  }
  .ap-play-btn:hover {
    background: linear-gradient(135deg, var(--gold), var(--gold-light));
    box-shadow: 0 6px 24px rgba(201,168,76,0.5); transform: scale(1.06);
  }
  .ap-vol { margin-left: auto; display: flex; align-items: center; gap: 6px; }
  .ap-vol-icon { font-size: 12px; color: var(--text-dim); cursor: pointer; transition: color 0.2s; }
  .ap-vol-icon:hover { color: var(--gold); }
  .ap-vol-slider {
    -webkit-appearance: none; appearance: none;
    width: 52px; height: 2px; background: rgba(201,168,76,0.18);
    outline: none; cursor: pointer; border-radius: 0;
  }
  .ap-vol-slider::-webkit-slider-thumb {
    -webkit-appearance: none; width: 10px; height: 10px;
    background: var(--gold); clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
    cursor: pointer; box-shadow: 0 0 6px rgba(201,168,76,0.7); transition: transform 0.2s;
  }
  .ap-vol-slider::-webkit-slider-thumb:hover { transform: scale(1.3); }
  .ap-toggle {
    pointer-events: all; display: flex; align-items: center; gap: 10px;
    padding: 11px 18px 11px 16px;
    background: linear-gradient(145deg, rgba(13,10,5,0.97), rgba(26,19,6,0.97));
    border: 1px solid rgba(201,168,76,0.26); border-top: none;
    cursor: pointer; transition: all 0.25s ease; box-shadow: 0 4px 22px rgba(0,0,0,0.6);
  }
  .audio-panel.open ~ .ap-toggle { border-top: 1px solid rgba(201,168,76,0.10); }
  .ap-toggle:hover {
    border-color: rgba(201,168,76,0.44);
    background: linear-gradient(145deg, rgba(20,15,5,0.98), rgba(32,24,8,0.98));
    box-shadow: 0 6px 30px rgba(201,168,76,0.12);
  }
  .ap-bars { display: flex; align-items: flex-end; gap: 2px; height: 14px; }
  .ap-bar { width: 3px; background: var(--gold); border-radius: 1px; opacity: 0.7; transform-origin: bottom; }
  .ap-bar.playing { animation: barBounce var(--dur) ease-in-out infinite alternate; }
  @keyframes barBounce { from { transform: scaleY(0.22); } to { transform: scaleY(1); } }
  .ap-toggle-label {
    font-family: 'Cormorant SC', serif; font-size: 10px;
    letter-spacing: 0.34em; color: var(--gold); opacity: 0.78; white-space: nowrap;
  }
  .ap-toggle-arr { font-size: 10px; color: var(--text-dim); margin-left: 2px; transition: transform 0.3s ease; }
  .audio-panel.open ~ .ap-toggle .ap-toggle-arr { transform: rotate(180deg); }

  /* ── PAGES ── */
  .page {
    min-height: 100vh; position: relative; overflow: hidden;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center; padding: 40px 24px;
  }
  .orn-top, .orn-bot {
    position: absolute; left: 50%; transform: translateX(-50%);
    width: 100%; max-width: 700px; height: 3px;
    background: linear-gradient(90deg, transparent, var(--gold), var(--gold-light), var(--gold), transparent);
    box-shadow: 0 0 28px rgba(201,168,76,0.45);
  }
  .orn-top { top: 0; } .orn-bot { bottom: 0; }
  .corner { position: absolute; width: 110px; height: 110px; opacity: 0.22; }
  .corner.tl { top:20px; left:20px; border-top:1px solid var(--gold); border-left:1px solid var(--gold); }
  .corner.tr { top:20px; right:20px; border-top:1px solid var(--gold); border-right:1px solid var(--gold); }
  .corner.bl { bottom:20px; left:20px; border-bottom:1px solid var(--gold); border-left:1px solid var(--gold); }
  .corner.br { bottom:20px; right:20px; border-bottom:1px solid var(--gold); border-right:1px solid var(--gold); }
  .divider { display: flex; align-items: center; justify-content: center; gap: 14px; margin: 18px 0; }
  .dl { width: 80px; height: 1px; background: linear-gradient(90deg, transparent, var(--gold)); }
  .dr { width: 80px; height: 1px; background: linear-gradient(90deg, var(--gold), transparent); }
  .dd { width: 7px; height: 7px; background: var(--gold); transform: rotate(45deg); box-shadow: 0 0 8px rgba(201,168,76,0.8); }
  .glow { position: absolute; border-radius: 50%; pointer-events: none; filter: blur(80px); }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: translateY(0); } }
  .eyebrow {
    font-family: 'Cormorant SC', serif; font-size: 12px; font-weight: 400;
    letter-spacing: 0.38em; color: var(--gold); opacity: 0.88; margin-bottom: 26px;
  }
  .section-label {
    font-family: 'Cormorant SC', serif; font-size: 11px; font-weight: 400;
    letter-spacing: 0.44em; color: var(--gold); opacity: 0.72; margin-bottom: 14px;
  }

  /* HERO */
  .hero-bg {
    background:
      radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.14) 0%, transparent 60%),
      radial-gradient(ellipse 60% 40% at 80% 80%, rgba(74,21,40,0.38) 0%, transparent 60%),
      linear-gradient(160deg, #0D0A05 0%, #1A1108 40%, #0D0A05 100%);
  }
  .hero-bg::before {
    content: ''; position: absolute; inset: 0;
    background-image: radial-gradient(circle, rgba(201,168,76,0.055) 1px, transparent 1px);
    background-size: 40px 40px; pointer-events: none;
  }
  .hero-content {
    text-align: center; position: relative; z-index: 2;
    max-width: 860px; animation: fadeUp 1.1s ease both;
  }
  .hero-title {
    font-family: 'Cormorant SC', serif;
    font-size: clamp(50px, 9.5vw, 98px);
    font-weight: 600; line-height: 1.0; letter-spacing: 0.025em;
    background: linear-gradient(180deg, var(--gold-light) 0%, var(--gold) 50%, var(--gold-dark) 100%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
    filter: drop-shadow(0 0 36px rgba(201,168,76,0.22)); margin-bottom: 6px;
  }
  .hero-dots { font-family: 'Cormorant SC', serif; font-size: 15px; color: var(--gold); letter-spacing: 0.28em; opacity: 0.75; margin-top: 8px; }
  .cta-btn {
    display: inline-flex; align-items: center; gap: 14px;
    margin-top: 48px; padding: 18px 52px;
    background: linear-gradient(135deg, var(--gold-dark), var(--gold), var(--gold-light));
    color: #160E02; font-family: 'Cormorant SC', serif;
    font-size: 13px; font-weight: 600; letter-spacing: 0.26em;
    border: none; cursor: pointer;
    clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
    transition: all 0.3s ease; box-shadow: 0 8px 38px rgba(201,168,76,0.32);
    animation: fadeUp 1.1s 0.35s ease both;
  }
  .cta-btn:hover {
    transform: translateY(-3px); box-shadow: 0 16px 56px rgba(201,168,76,0.52);
    background: linear-gradient(135deg, var(--gold), var(--gold-light), #FFF4B0);
  }
  .cta-btn .arr { font-size: 17px; transition: transform 0.3s ease; }
  .cta-btn:hover .arr { transform: translateX(5px); }

  /* DETAILS */
  .details-bg {
    background:
      radial-gradient(ellipse 100% 60% at 50% 100%, rgba(74,21,40,0.48) 0%, transparent 60%),
      radial-gradient(ellipse 60% 50% at 10% 20%, rgba(201,168,76,0.065) 0%, transparent 50%),
      linear-gradient(180deg, #0A0806 0%, #100D05 100%);
  }
  .det-header { text-align: center; margin-bottom: 46px; animation: fadeUp 0.8s ease both; }
  .det-title {
    font-family: 'EB Garamond', serif; font-size: clamp(28px, 5vw, 46px);
    font-style: italic; font-weight: 500; color: var(--text-primary);
  }
  .cards-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(238px, 1fr));
    gap: 20px; width: 100%; max-width: 840px; animation: fadeUp 0.8s 0.2s ease both;
  }
  .info-card {
    background: linear-gradient(135deg, rgba(201,168,76,0.055), rgba(201,168,76,0.018));
    border: 1px solid rgba(201,168,76,0.19); padding: 38px 28px;
    text-align: center; position: relative; transition: all 0.3s ease;
  }
  .info-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .info-card:hover::before { opacity: 1; }
  .info-card:hover {
    border-color: rgba(201,168,76,0.36);
    background: linear-gradient(135deg, rgba(201,168,76,0.088), rgba(201,168,76,0.028));
    transform: translateY(-4px);
  }
  .card-icon { font-size: 28px; margin-bottom: 14px; display: block; }
  .card-label {
    font-family: 'Cormorant SC', serif; font-size: 10px; font-weight: 400;
    letter-spacing: 0.4em; color: var(--gold); text-transform: uppercase;
    margin-bottom: 11px; opacity: 0.72;
  }
  .card-value {
    font-family: 'Libre Baskerville', serif; font-weight: 700;
    color: var(--text-primary); line-height: 1.3;
  }
  .card-value.time-value { font-size: clamp(15px, 2vw, 19px); white-space: nowrap; }
  .card-value.default-value { font-size: clamp(19px, 2.8vw, 25px); }
  .card-sub { font-family: 'EB Garamond', serif; font-size: 15px; color: var(--text-dim); margin-top: 7px; font-style: italic; }
  .next-btn {
    display: inline-flex; align-items: center; gap: 12px;
    margin-top: 42px; padding: 15px 40px;
    background: transparent; border: 1px solid rgba(201,168,76,0.33);
    color: var(--gold); font-family: 'Cormorant SC', serif;
    font-size: 12px; font-weight: 500; letter-spacing: 0.3em;
    cursor: pointer; transition: all 0.3s ease; animation: fadeUp 0.8s 0.4s ease both;
  }
  .next-btn:hover {
    border-color: var(--gold); background: rgba(201,168,76,0.065);
    transform: translateY(-3px); box-shadow: 0 8px 28px rgba(201,168,76,0.16);
  }
  .back-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: transparent; border: 1px solid rgba(201,168,76,0.2);
    color: var(--text-dim); font-family: 'Cormorant SC', serif;
    font-size: 10px; font-weight: 400; letter-spacing: 0.3em;
    padding: 10px 24px; cursor: pointer; transition: all 0.3s ease; margin-top: 18px;
  }
  .back-btn:hover {
    border-color: rgba(201,168,76,0.38); color: var(--gold);
    background: rgba(201,168,76,0.045); transform: translateX(-4px);
  }

  /* CAMERA ROLL */
  .roll-page {
    min-height: 100vh; position: relative; overflow: hidden;
    display: flex; flex-direction: column; align-items: center;
    background:
      radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,168,76,0.09) 0%, transparent 55%),
      linear-gradient(180deg, #0D0A05 0%, #0A0806 100%);
    padding: 0;
  }
  .roll-header { text-align: center; padding: 46px 24px 28px; width: 100%; animation: fadeUp 0.7s ease both; }
  .roll-title {
    font-family: 'EB Garamond', serif; font-size: clamp(30px, 5vw, 50px);
    font-style: italic; font-weight: 500; color: var(--text-primary); margin-bottom: 4px;
  }
  .roll-sub { font-family: 'Cormorant SC', serif; font-size: 11px; letter-spacing: 0.32em; color: var(--text-dim); margin-top: 8px; }
  .sprocket {
    width: 100%; height: 34px; background: #0C0805;
    border-top: 2px solid #241C0E; border-bottom: 2px solid #241C0E;
    display: flex; align-items: center; overflow: hidden; flex-shrink: 0;
  }
  .sprocket-hole { width: 17px; height: 21px; flex-shrink: 0; border: 2px solid #342A18; border-radius: 3px; background: #050302; margin: 0 9px; }
  .film-outer { width: 100%; overflow: hidden; background: #090704; padding: 18px 0; position: relative; }
  .film-outer::before, .film-outer::after { content: ''; position: absolute; top: 0; bottom: 0; width: 120px; z-index: 10; pointer-events: none; }
  .film-outer::before { left: 0; background: linear-gradient(90deg, #090704, transparent); }
  .film-outer::after  { right: 0; background: linear-gradient(90deg, transparent, #090704); }
  .film-track { display: flex; gap: 0; width: max-content; animation: filmRoll 90s linear infinite; will-change: transform; }
  .film-track:hover { animation-play-state: paused; }
  @keyframes filmRoll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .frame { flex-shrink: 0; width: 190px; display: flex; flex-direction: column; align-items: center; padding: 0 7px; cursor: default; transition: transform 0.3s ease; position: relative; }
  .frame:hover { transform: scale(1.07) translateY(-5px); z-index: 10; }
  .frame-photo { width: 172px; height: 198px; border: 3px solid #28200E; position: relative; overflow: hidden; box-shadow: inset 0 0 22px rgba(0,0,0,0.85), 2px 2px 14px rgba(0,0,0,0.95); }
  .frame-photo::after {
    content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none;
    opacity: 0.28; mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='0.14'/%3E%3C/svg%3E");
    background-size: 200px 200px;
  }
  .frame-inner { width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 9px; position: relative; z-index: 1; }
  .frame-inner::before { content: ''; position: absolute; inset: 0; z-index: 2; background: radial-gradient(ellipse 70% 70% at 50% 50%, transparent 38%, rgba(0,0,0,0.68) 100%); }
  .fi-initials { font-family: 'Cormorant SC', serif; font-size: 38px; font-weight: 600; line-height: 1; letter-spacing: 0.04em; position: relative; z-index: 3; text-shadow: 0 2px 16px rgba(0,0,0,0.9); }
  .leak { position: absolute; top: -24px; right: -24px; width: 90px; height: 90px; border-radius: 50%; opacity: 0.1; pointer-events: none; z-index: 4; }
  .frame-cap { width: 172px; background: #0C0804; border: 3px solid #28200E; border-top: none; padding: 10px 10px 13px; text-align: center; }
  .cap-name { font-family: 'EB Garamond', serif; font-size: 13px; font-style: italic; font-weight: 500; color: var(--cream-dim); line-height: 1.3; display: block; margin-bottom: 5px; }
  .cap-empid { font-family: 'Libre Baskerville', serif; font-size: 11px; font-weight: 700; color: var(--gold); letter-spacing: 0.18em; display: block; opacity: 0.75; }
  .roll-footer { padding: 18px 24px 90px; text-align: center; width: 100%; animation: fadeUp 0.7s 0.5s ease both; }
  .roll-note { font-family: 'EB Garamond', serif; font-size: 13px; font-style: italic; color: var(--text-dim); margin-bottom: 18px; }
  .foot-row { display: flex; justify-content: center; align-items: center; flex-wrap: wrap; gap: 20px; }
  .congrats-text { font-family: 'Cormorant SC', serif; font-size: 10px; color: var(--gold); letter-spacing: 0.36em; opacity: 0.4; }
`;

/* ── AUDIO PLAYER ── */
function AudioPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState(PLAYLIST[0].src);
  const hasAutoPlayed = useRef(false);

  const track = PLAYLIST[0];
  const loopStart = track.loopStart ?? 0;
  const loopEnd = track.loopEnd ?? null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setSrc(url);
    hasAutoPlayed.current = false;
    const audio = audioRef.current;
    if (audio) {
      audio.src = url;
      audio.currentTime = loopStart;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.currentTime = loopStart;
    const tryPlay = () => {
      if (hasAutoPlayed.current) return;
      hasAutoPlayed.current = true;
      audio.play().then(() => setPlaying(true)).catch(() => {});
    };
    audio.addEventListener("canplaythrough", tryPlay, { once: true });
    document.addEventListener("click", tryPlay, { once: true });
    document.addEventListener("touchstart", tryPlay, { once: true });
    return () => {
      document.removeEventListener("click", tryPlay);
      document.removeEventListener("touchstart", tryPlay);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => {
      if (loopEnd !== null && audio.currentTime >= loopEnd) audio.currentTime = loopStart;
      const span = (loopEnd ?? audio.duration) - loopStart;
      const elapsed = audio.currentTime - loopStart;
      if (span > 0) setProgress(Math.max(0, (elapsed / span) * 100));
    };
    const onEnded = () => { audio.currentTime = loopStart; audio.play().catch(() => {}); };
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    return () => { audio.removeEventListener("timeupdate", onTimeUpdate); audio.removeEventListener("ended", onEnded); };
  }, [loopStart, loopEnd]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play().then(() => setPlaying(true)).catch(() => {}); }
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const span = (loopEnd ?? audio.duration) - loopStart;
    audio.currentTime = loopStart + ratio * span;
  };

  const barDurs = ["0.5s", "0.7s", "0.4s", "0.6s"];

  return (
    <>
      <audio ref={audioRef} src={src} preload="auto" />
      <div className="audio-player">
        <div className={`audio-panel${open ? " open" : ""}`}>
          <div className="audio-panel-inner">
            <p className="ap-eyebrow">✦ Now Playing ✦</p>
            <p className="ap-track">{track.title}</p>
            <p className="ap-artist">{track.artist}</p>
            <div className="ap-progress-wrap" onClick={handleProgressClick}>
              <div className="ap-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="ap-controls">
              <button className="ap-play-btn" onClick={togglePlay}>{playing ? "⏸" : "▶"}</button>
              <label title="Load local MP3"
                style={{ cursor: "pointer", fontSize: "13px", color: "var(--text-dim)", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = "var(--gold)"}
                onMouseLeave={e => e.currentTarget.style.color = "var(--text-dim)"}
              >
                📂
                <input type="file" accept="audio/*" onChange={handleFileChange} style={{ display: "none" }} />
              </label>
              <div className="ap-vol">
                <span className="ap-vol-icon" onClick={() => setMuted(m => !m)}>
                  {muted || volume === 0 ? "🔇" : "🔊"}
                </span>
                <input type="range" min="0" max="1" step="0.02"
                  value={muted ? 0 : volume} className="ap-vol-slider"
                  onChange={e => { setVolume(+e.target.value); setMuted(false); }}
                />
              </div>
            </div>
          </div>
        </div>
        <button className="ap-toggle" onClick={() => setOpen(o => !o)}>
          <div className="ap-bars">
            {barDurs.map((d, i) => (
              <div key={i} className={`ap-bar${playing ? " playing" : ""}`}
                style={{ "--dur": d, height: `${[10,14,8,12][i]}px`, opacity: playing ? 0.9 : 0.35 }} />
            ))}
          </div>
          <span className="ap-toggle-label">{playing ? `${track.title.slice(0, 18)}…` : "Music"}</span>
          <span className="ap-toggle-arr">▲</span>
        </button>
      </div>
    </>
  );
}

/* ── SPROCKET & FRAME ── */
function Sprocket() {
  return (
    <div className="sprocket">
      {Array.from({ length: 64 }).map((_, i) => <div key={i} className="sprocket-hole" />)}
    </div>
  );
}

// Frame with 3-tier fallback:
// 1. thumbnail?sz=w400  (primary — fast, cached)
// 2. thumbnail?sz=w800  (different cache bucket, fixes some misses)
// 3. lh3.googleusercontent.com/d/  (direct CDN, last resort)
// 4. initials (if all URLs fail)
function Frame({ candidate }) {
  const pal = getPalette(candidate.id);
  const initials = getInitials(candidate.name);
  const urls = getPhotoUrls(candidate.id);
  const [urlIndex, setUrlIndex] = useState(0);

  const currentSrc = urlIndex < urls.length ? urls[urlIndex] : null;

  return (
    <div className="frame">
      <div className="frame-photo" style={{ background: pal.bg }}>
        <div className="leak" style={{ background: `radial-gradient(circle, ${pal.accent}, transparent)` }} />
        {currentSrc ? (
          <img
            key={currentSrc}
            src={currentSrc}
            alt={candidate.name}
            onError={() => setUrlIndex(i => i + 1)}
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center top",
              position: "absolute", inset: 0, zIndex: 1, display: "block",
            }}
          />
        ) : (
          <div className="frame-inner">
            <span className="fi-initials" style={{ color: pal.text }}>{initials}</span>
          </div>
        )}
      </div>
      <div className="frame-cap">
        <span className="cap-name">{candidate.name}</span>
        <span className="cap-empid">{candidate.id}</span>
      </div>
    </div>
  );
}

function FilmRoll() {
  const doubled = [...candidates, ...candidates];
  return (
    <div className="film-outer">
      <div className="film-track">
        {doubled.map((c, i) => <Frame key={`${c.id}-${i}`} candidate={c} />)}
      </div>
    </div>
  );
}

/* ══════════ PAGES ══════════ */
function HeroPage({ onNext }) {
  return (
    <div className="page hero-bg">
      <div className="orn-top" /><div className="orn-bot" />
      <div className="corner tl" /><div className="corner tr" />
      <div className="corner bl" /><div className="corner br" />
      <div className="glow" style={{ width:600,height:280,top:-90,left:"50%",transform:"translateX(-50%)",background:"rgba(201,168,76,0.065)" }} />
      <div className="glow" style={{ width:380,height:380,bottom:-90,right:-90,background:"rgba(74,21,40,0.26)" }} />
      <div className="hero-content">
        <p className="eyebrow">✦ · ✦</p>
        <div className="divider"><div className="dl"/><div className="dd"/><div className="dr"/></div>
        <h1 className="hero-title">2025<br/>Batch 8<br/>Graduation</h1>
        <div className="divider"><div className="dl"/><div className="dd"/><div className="dr"/></div>
        <p className="hero-dots">✦&ensp;✦&ensp;✦</p>
        <button className="cta-btn" onClick={onNext}>
          View Ceremony Details <span className="arr">→</span>
        </button>
      </div>
    </div>
  );
}

function DetailsPage({ onBack, onNext }) {
  return (
    <div className="page details-bg">
      <div className="glow" style={{ width:480,height:180,bottom:-50,left:"50%",transform:"translateX(-50%)",background:"rgba(74,21,40,0.36)" }} />
      <div className="corner tl" /><div className="corner tr" />
      <div className="corner bl" /><div className="corner br" />
      <div className="det-header">
        <p className="section-label">✦ Ceremony Information ✦</p>
        <h2 className="det-title">Event Details</h2>
        <div className="divider" style={{marginTop:14}}><div className="dl"/><div className="dd"/><div className="dr"/></div>
      </div>
      <div className="cards-grid">
        <div className="info-card">
          <span className="card-icon">🕐</span>
          <p className="card-label">Time</p>
          <p className="card-value time-value">12:00 PM – 3:00 PM</p>
        </div>
        <div className="info-card">
          <span className="card-icon">📅</span>
          <p className="card-label">Date</p>
          <p className="card-value default-value">27th March 2025</p>
        </div>
        <div className="info-card">
          <span className="card-icon">📍</span>
          <p className="card-label">Venue</p>
          <p className="card-value default-value">L14 Board Room</p>
        </div>
      </div>
      <button className="next-btn" onClick={onNext}>View Graduating Candidates →</button>
      <button className="back-btn" onClick={onBack}>← Back to Home</button>
    </div>
  );
}

function CandidatesPage({ onBack }) {
  return (
    <div className="roll-page">
      <div className="glow" style={{ width:580,height:160,top:-50,left:"50%",transform:"translateX(-50%)",background:"rgba(201,168,76,0.055)" }} />
      <div className="roll-header">
        <p className="section-label">✦ Batch 8 · 2025 ✦</p>
        <h2 className="roll-title">Graduating Candidates</h2>
        <p className="roll-sub">{candidates.length} MEMBERS</p>
        <div className="divider" style={{marginTop:16}}><div className="dl"/><div className="dd"/><div className="dr"/></div>
      </div>
      <Sprocket />
      <FilmRoll />
      <Sprocket />
      <div className="roll-footer">
        <div className="foot-row">
          <button className="back-btn" style={{margin:0}} onClick={onBack}>← Back to Details</button>
          <span className="congrats-text">CONGRATULATIONS · BATCH 8 2025</span>
        </div>
      </div>
    </div>
  );
}

/* ══════════ ROOT ══════════ */
export default function App() {
  const [page, setPage] = useState("hero");
  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  return (
    <>
      <style>{css}</style>
      {page === "hero"       && <HeroPage       onNext={() => setPage("details")} />}
      {page === "details"    && <DetailsPage    onBack={() => setPage("hero")} onNext={() => setPage("candidates")} />}
      {page === "candidates" && <CandidatesPage onBack={() => setPage("details")} />}
      <AudioPlayer />
    </>
  );
}
