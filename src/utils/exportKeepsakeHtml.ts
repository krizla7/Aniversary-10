import {
  FAVOURITE_MOMENTS,
  GALLERY_SLOTS,
  LOVE_LETTER_TEXT,
  PROMISES_LIST,
  REASONS_LIST,
  TIMELINE_MILESTONES,
} from '../data/anniversaryData';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function downloadStandaloneHtml(
  photos: Record<string, string>,
  captions: Record<string, string>,
  extraSlotIds: string[] = [],
  audioTrack: { name: string; dataUrl: string } | null = null
): void {
  const timelineHtml = TIMELINE_MILESTONES.map((m) => {
    const img = photos[m.id];
    const mediaHtml = img
      ? `<div class="photo-slot has-image"><img src="${img}" alt="${escapeHtml(m.defaultCaption)}" /></div>`
      : `<div class="photo-slot"><div class="photo-placeholder-text">${escapeHtml(m.placeholderLabel)}</div></div>`;
    return `
      <article class="timeline-card">
        <span class="chapter">${escapeHtml(m.chapter)}</span>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.description)}</p>
        ${mediaHtml}
      </article>`;
  }).join('\n');

  const reasonsHtml = REASONS_LIST.map(
    (r) => `
      <div class="reason-card" onclick="this.classList.toggle('active')">
        <div class="reason-top"><span>${escapeHtml(r.number)}</span><span>♥</span></div>
        <h3>${escapeHtml(r.title)}</h3>
        <p class="reason-desc">${escapeHtml(r.description)}</p>
      </div>`
  ).join('\n');

  const allGallerySlots = [
    ...GALLERY_SLOTS,
    ...extraSlotIds.map((id, i) => ({
      id,
      label: `Memory ${String(GALLERY_SLOTS.length + i + 1).padStart(2, '0')}`,
      defaultCaption: 'Another favourite memory',
    })),
  ];

  const galleryHtml = allGallerySlots.map((g) => {
    const img = photos[g.id];
    const cap = captions[g.id] ?? g.defaultCaption;
    const mediaHtml = img
      ? `<div class="photo-slot has-image" onclick="openLightbox('${img.replace(/'/g, "\\'")}', '${escapeHtml(cap).replace(/'/g, "\\'")}')"><img src="${img}" alt="${escapeHtml(cap)}" /></div>`
      : `<div class="photo-slot"><div class="photo-placeholder-text">${escapeHtml(g.label)}</div></div>`;
    return `
      <div class="gallery-item">
        ${mediaHtml}
        <p class="caption">${escapeHtml(cap)}</p>
      </div>`;
  }).join('\n');

  const momentsHtml = FAVOURITE_MOMENTS.map(
    (m) => `
      <div class="moment-card" onclick="this.classList.toggle('open')">
        <h3>${escapeHtml(m.prompt)}</h3>
        <p class="moment-body">${escapeHtml(m.message)}</p>
      </div>`
  ).join('\n');

  const promisesHtml = PROMISES_LIST.map(
    (p) => `
      <div class="promise-card">
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
      </div>`
  ).join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Chris &amp; Precious — 10 Months of Us ❤️</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Plus Jakarta Sans',sans-serif;background:#070507;color:#f9f3f0;line-height:1.75;overflow-x:hidden}
  .cursive{font-family:'Great Vibes',cursive;color:#f4dfc0}
  .serif{font-family:'Cormorant Garamond',serif}
  #intro{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:2rem;background:radial-gradient(circle at 50% 40%,rgba(110,20,42,.38),#070507 70%);transition:opacity .9s,visibility .9s}
  #intro.hide{opacity:0;visibility:hidden;pointer-events:none}
  .intro-box{max-width:680px;width:100%;text-align:center;padding:3rem 2rem;border-radius:26px;background:rgba(18,10,14,.75);border:1px solid rgba(223,192,138,.2)}
  .btn{display:inline-block;margin-top:1.6rem;padding:.95rem 2.2rem;border-radius:99px;border:1px solid rgba(244,223,192,.35);background:linear-gradient(135deg,#6e142a,#b92d4d);color:#fff;font-weight:500;cursor:pointer;font-size:1rem}
  main{max-width:1100px;margin:0 auto;padding:4rem 1.25rem}
  section{margin-bottom:5rem}
  h2.section-h{text-align:center;font-size:clamp(2.2rem,5vw,3.4rem);margin-bottom:2rem}
  .grid{display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
  .timeline-card,.reason-card,.moment-card,.promise-card,.gallery-item{background:rgba(20,11,15,.72);border:1px solid rgba(223,192,138,.18);border-radius:18px;padding:1.5rem}
  .chapter{font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:#e07a90}
  h3{font-family:'Cormorant Garamond',serif;font-size:1.45rem;color:#f4dfc0;margin:.35rem 0 .6rem}
  .photo-slot{margin-top:1rem;aspect-ratio:16/10;border-radius:12px;overflow:hidden;border:1px dashed rgba(223,192,138,.28);display:flex;align-items:center;justify-content:center;color:#9e8a89;cursor:pointer}
  .photo-slot.has-image{border-style:solid}
  .photo-slot img{width:100%;height:100%;object-fit:cover}
  .letter-box{max-width:800px;margin:0 auto;padding:2.5rem;border-radius:24px;border:1px solid rgba(223,192,138,.25);background:rgba(17,10,14,.85);font-family:'Cormorant Garamond',serif;font-size:1.22rem;white-space:pre-wrap}
  .reason-card,.moment-card{cursor:pointer}
  .reason-top{display:flex;justify-content:space-between;color:#dfc08a;font-family:'Cormorant Garamond',serif;font-size:1.5rem}
  .reason-desc,.moment-body{max-height:0;overflow:hidden;opacity:0;transition:all .4s}
  .reason-card.active .reason-desc,.moment-card.open .moment-body{max-height:240px;opacity:1;margin-top:.75rem}
  .caption{font-family:'Cormorant Garamond',serif;font-style:italic;text-align:center;margin-top:.65rem;color:#d5c6c3}
  .finale{text-align:center;padding:3rem 1.5rem;border-radius:26px;border:1px solid rgba(223,192,138,.28);background:rgba(16,9,13,.88)}
  #secret{display:none;margin-top:1.5rem;padding:1.4rem;border-radius:16px;background:rgba(110,20,42,.25);border:1px solid rgba(224,122,144,.4);font-family:'Cormorant Garamond',serif;font-size:1.35rem;font-style:italic;color:#f4dfc0}
  #lightbox{position:fixed;inset:0;background:rgba(5,3,5,.94);display:none;flex-direction:column;align-items:center;justify-content:center;z-index:90;padding:1.5rem}
  #lightbox.open{display:flex}
  #lightbox img{max-height:78vh;max-width:95vw;border-radius:12px}
</style>
</head>
<body>
<div id="intro">
  <div class="intro-box">
    <p style="font-size:.75rem;letter-spacing:.22em;text-transform:uppercase;color:#dfc08a;margin-bottom:1rem">Chris &amp; Precious · 10 Months</p>
    <h1 class="cursive" style="font-size:clamp(2.5rem,7vw,4.3rem)">To My Favourite Person ❤️</h1>
    <p class="serif" style="font-size:clamp(1.5rem,4vw,2.3rem);margin-top:.6rem">Happy <span style="color:#e07a90;font-style:italic">10 Months</span>, Precious.</p>
    <button class="btn" onclick="startExperience()">Open Your Surprise ❤️</button>
  </div>
</div>
${audioTrack ? `<audio id="bgMusic" src="${audioTrack.dataUrl}" loop></audio><button id="musicPill" onclick="toggleBgMusic()" style="position:fixed;bottom:16px;right:16px;z-index:80;padding:10px 18px;border-radius:99px;border:1px solid rgba(223,192,138,.35);background:rgba(18,10,14,.9);color:#f4dfc0;cursor:pointer;font-size:.82rem">⏸ ${escapeHtml(audioTrack.name)}</button>` : ''}
<main>
  <section><h2 class="cursive section-h">Our Love Story</h2><div class="grid">${timelineHtml}</div></section>
  <section><h2 class="cursive section-h">A Letter From Me to You</h2><div class="letter-box">${escapeHtml(LOVE_LETTER_TEXT)}<br><br><span class="cursive" style="font-size:2rem;color:#e07a90">With all my love,<br>Chris ❤️</span></div></section>
  <section><h2 class="serif section-h">10 Reasons Why You're Special to Me</h2><div class="grid">${reasonsHtml}</div></section>
  <section><h2 class="serif section-h">Little Moments, Big Memories.</h2><div class="grid">${galleryHtml}</div></section>
  <section><h2 class="cursive section-h">Our Favourite Moments</h2><div class="grid">${momentsHtml}</div></section>
  <section><h2 class="serif section-h">Things I Promise to Keep Working On.</h2><div class="grid">${promisesHtml}</div></section>
  <section class="finale">
    <h2 class="serif" style="font-size:clamp(2rem,5vw,3rem);color:#f4dfc0">10 Months Down, A Lifetime of Memories to Go.</h2>
    <p style="max-width:600px;margin:1rem auto;color:#d5c6c3">Thank you for being part of my life, Precious. Here's to everything we've been and everything we're still becoming.</p>
    <p class="cursive" style="font-size:2.1rem;color:#e07a90">Forever grateful for you.<br>Love, Chris ❤️</p>
    <button class="btn" onclick="document.getElementById('secret').style.display='block'">One More Thing...</button>
    <div id="secret">“If I had to choose all over again, I'd still want to create these memories with you. Happy Anniversary, my love. ❤️”</div>
  </section>
</main>
<div id="lightbox" onclick="this.classList.remove('open')"><img id="lbImg" src="" alt="" /><p id="lbCap" class="caption"></p></div>
<script>
function startExperience(){document.getElementById('intro').classList.add('hide');var a=document.getElementById('bgMusic');if(a){a.play().catch(function(){});}}
function toggleBgMusic(){var a=document.getElementById('bgMusic'),b=document.getElementById('musicPill');if(!a||!b)return;if(a.paused){a.play();b.textContent='⏸ '+${JSON.stringify(audioTrack?.name || 'Music')};}else{a.pause();b.textContent='▶ '+${JSON.stringify(audioTrack?.name || 'Music')};}}
function openLightbox(src,cap){document.getElementById('lbImg').src=src;document.getElementById('lbCap').textContent=cap;document.getElementById('lightbox').classList.add('open');}
</script>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'chris-and-precious-10-months.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
