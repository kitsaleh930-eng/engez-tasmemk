// ==========================================================
// انجز تصميمك — منطق الصفحة
// ==========================================================

// ---------- Icon set (line-style SVGs, one per category) ----------
const ICONS = {
  card: `<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="7" cy="12" r="1.6" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="10" x2="19" y2="10" stroke="currentColor" stroke-width="1.6"/><line x1="12" y1="14" x2="17" y2="14" stroke="currentColor" stroke-width="1.6"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 3v18M5 3c3 0 3 4 0 4M19 3v18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><line x1="11" y1="7" x2="17" y2="7" stroke="currentColor" stroke-width="1.6"/><line x1="11" y1="11" x2="17" y2="11" stroke="currentColor" stroke-width="1.6"/><line x1="11" y1="15" x2="15" y2="15" stroke="currentColor" stroke-width="1.6"/></svg>`,
  box: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l9 5v8l-9 5-9-5V8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 8l9 5 9-5M12 13v8" stroke="currentColor" stroke-width="1.6"/></svg>`,
  identity: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="1.6"/><path d="M6.5 18.5c1-2.5 3-3.5 5.5-3.5s4.5 1 5.5 3.5" stroke="currentColor" stroke-width="1.6"/></svg>`,
  logo: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2l3 6 6 1-4.5 4.5 1 6.5L12 17l-5.5 3 1-6.5L3 9l6-1z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 5c2-1.5 5-1.5 8 0v14c-3-1.5-6-1.5-8 0z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M20 5c-2-1.5-5-1.5-8 0v14c3-1.5 6-1.5 8 0z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  notebook: `<svg viewBox="0 0 24 24" fill="none"><rect x="4" y="3" width="16" height="18" rx="1.5" stroke="currentColor" stroke-width="1.7"/><line x1="8" y1="8" x2="16" y2="8" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="16" x2="13" y2="16" stroke="currentColor" stroke-width="1.5"/></svg>`,
  presentation: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4" width="18" height="12" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="M8 20l4-4 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 9l3 3 2-2 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
  social: `<svg viewBox="0 0 24 24" fill="none"><circle cx="6" cy="12" r="2.4" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="6" r="2.4" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="18" r="2.4" stroke="currentColor" stroke-width="1.7"/><line x1="8" y1="11" x2="16" y2="7" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="13" x2="16" y2="17" stroke="currentColor" stroke-width="1.5"/></svg>`,
  photo: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.6" stroke="currentColor" stroke-width="1.5"/><path d="M4 17l5-5 3 3 4-4 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  video: `<svg viewBox="0 0 24 24" fill="none"><rect x="2.5" y="6" width="14" height="12" rx="1.5" stroke="currentColor" stroke-width="1.8"/><path d="M16.5 10.5l5-3v9l-5-3z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>`,
  ai: `<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="5" width="14" height="14" rx="3" stroke="currentColor" stroke-width="1.8"/><circle cx="9.5" cy="10" r="1.3" fill="currentColor"/><circle cx="14.5" cy="10" r="1.3" fill="currentColor"/><path d="M9 15c1 1 5 1 6 0" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
};

const fmt = (n) => n.toLocaleString('ar-EG') + ' ج.م';
function waLink(message){ return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`; }

// ---------- Render services grouped by category ----------
function renderServices(){
  const wrap = document.getElementById('serviceGroups');
  const order = ['print', 'digital'];

  wrap.innerHTML = order.map(groupKey => {
    const groupServices = SERVICES.filter(s => s.group === groupKey);
    const g = GROUPS[groupKey];
    return `
      <div class="service-group">
        <div class="group-title">${g.label} <span class="group-title-en">${g.labelEn}</span></div>
        <div class="service-grid">
          ${groupServices.map(s => `
            <div class="service-card">
              <div class="service-icon-badge">${ICONS[s.icon]}</div>
              <div>
                <div class="service-name">${s.name}</div>
                <div class="service-name-en">${s.nameEn}</div>
              </div>
              <p class="service-desc">${s.desc}</p>
              <div class="service-row">
                <span class="service-price">من ${fmt(s.startPrice)}</span>
                <button class="service-order" data-msg="${encodeURIComponent(s.waMessage)}">اطلب الآن</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  wrap.querySelectorAll('.service-order').forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = decodeURIComponent(btn.dataset.msg);
      window.open(waLink(msg), '_blank', 'noopener');
    });
  });
}

// ---------- Gallery: صور شغل حقيقية (لو موجودة) أو مساحات فاضية (لو لسه فاضي) ----------
// ⚠️ لإضافة شغلك الحقيقي: افتح services.js وحط اسم الصورة في images: [] لكل صنف
// مثال: images: ["work/card-1.jpg", "work/card-2.jpg"]
const DEFAULT_PLACEHOLDERS = 2; // عدد المساحات الفاضية لو الصنف لسه من غير صور

function renderGallery(){
  const wrap = document.getElementById('galleryGroups');

  wrap.innerHTML = SERVICES.map(s => {
    const hasImages = s.images && s.images.length > 0;
    const items = hasImages
      ? s.images.map(src => `
          <div class="gallery-item">
            <img src="${src}" alt="${s.name}" loading="lazy">
          </div>
        `).join('')
      : Array.from({ length: DEFAULT_PLACEHOLDERS }, (_, i) => `
          <div class="gallery-placeholder">
            <span class="ph-icon">🖼️</span>
            <span>قالب ${i + 1}<br>"${s.name}"</span>
          </div>
        `).join('');

    return `
      <div class="gallery-group">
        <div class="gallery-group-title">${s.name} <span class="group-title-en">${s.nameEn}</span></div>
        <div class="gallery-grid">${items}</div>
      </div>
    `;
  }).join('');
}

// ---------- WhatsApp links across the page ----------
function wireWhatsappLinks(){
  const generic = waLink("عايز أعرف تفاصيل عن خدماتكم");
  ['navWhatsapp','heroWhatsapp','footerWhatsapp','floatingWhatsapp'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.href = generic;
  });
}

// ---------- Logo upload (local preview only — see README for permanent branding) ----------
function wireLogoUpload(){
  const input = document.getElementById('logoInput');
  const targets = [
    { img: document.getElementById('splashLogoImg'), placeholder: document.getElementById('splashLogoPlaceholder') },
    { img: document.getElementById('headerLogoImg'), placeholder: document.getElementById('headerLogoPlaceholder') },
  ];
  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      targets.forEach(t => {
        if(t.img){ t.img.src = ev.target.result; t.img.classList.remove('hidden'); }
        if(t.placeholder){ t.placeholder.classList.add('hidden'); }
      });
    };
    reader.readAsDataURL(file);
  });
}

// ---------- Splash dismiss ----------
function wireSplash(){
  const splash = document.getElementById('splash');
  document.getElementById('splashStart').addEventListener('click', () => {
    splash.classList.add('dismissed');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderGallery();
  wireWhatsappLinks();
  wireLogoUpload();
  wireSplash();
});
