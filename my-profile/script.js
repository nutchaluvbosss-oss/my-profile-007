/**
 * ========================================================
 * My Developer Portfolio 2.0 - Nutcha Luoongkeaw
 * Student ID: 68219010007
 * Features:
 *   - Original Welcome & Cost Estimator logic (Preserved 100%)
 *   - 01 Project Filter: ระบบกรองหมวดหมู่ผลงาน
 *   - 02 Contact Form: แบบฟอร์มติดต่อพร้อมตรวจสอบความถูกต้อง
 *   - 03 Dark Mode: ระบบสลับธีม สว่าง / มืด พร้อมจำสถานะ
 *   - 04 Project Details: ระบบ Modal แสดงรายละเอียดผลงาน
 * ========================================================
 */

// --------------------------------------------------------
// [1] ORIGINAL CORE ELEMENTS & INITIAL LOGIC (PRESERVED)
// --------------------------------------------------------
const welcomeMessage = document.getElementById('welcomeMessage');
const welcomeForm = document.getElementById('welcomeForm');
const visitorNameInput = document.getElementById('visitorName');
const estimateResult = document.getElementById('estimateResult');
const estimatorSection = document.getElementById('estimator');
const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');

// Greeting prompt on page load (Preserved for compatibility)
let visitorName = null;
try {
  visitorName = prompt('กรุณากรอกชื่อของคุณ');
} catch (e) {
  // Graceful fallback if prompt is restricted in iframe/sandbox
}

const displayName = visitorName && visitorName.trim()
  ? visitorName.trim()
  : 'ผู้เยี่ยมชม';

if (visitorNameInput) {
  visitorNameInput.value = visitorName && visitorName.trim()
    ? visitorName.trim()
    : '';
}

if (welcomeMessage) {
  welcomeMessage.textContent =
    `ยินดีต้อนรับคุณ ${displayName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
}

if (welcomeForm && visitorNameInput && welcomeMessage) {
  welcomeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const enteredName = visitorNameInput.value.trim();

    if (!enteredName) {
      visitorNameInput.focus();
      return;
    }

    welcomeMessage.textContent =
      `ยินดีต้อนรับคุณ ${enteredName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;
  });
}

window.testConnection = async function testConnection() {
  try {
    const { data, error } = await window.supabaseClient
      .from('profiles').select('id, full_name, nickname, bio')
      .order('id', { ascending: true }).limit(1).maybeSingle();
    if (error) throw error;
    if (!data) return console.warn("⚠️ ไม่พบแถวที่อ่านได้ใน profiles");
    console.log("✅ เชื่อมต่อ Supabase สำเร็จ");
    console.log("✅ อ่านข้อมูลจากตาราง profiles สำเร็จ");
    console.log(data);
  } catch (error) {
    console.error("❌ เชื่อมต่อหรืออ่านข้อมูลไม่สำเร็จ", error.message);
  }
};
window.testConnection();

// Initial Cost Estimator prompt (Preserved for compatibility)
let requestedPages = 1;
try {
  const pagesPrompt = prompt('ต้องการให้พัฒนาเว็บไซต์กี่หน้า?', '1');
  if (pagesPrompt !== null) {
    requestedPages = Number(pagesPrompt);
  }
} catch (e) {
  // Graceful fallback
}

function updateCostEstimate(pages) {
  if (estimateResult) {
    if (Number.isInteger(pages) && pages > 0) {
      const totalCost = pages * 500;
      estimateResult.textContent =
        `จำนวน ${pages} หน้า · ค่าบริการรวม ${totalCost.toLocaleString('th-TH')} บาท`;
    } else {
      estimateResult.textContent =
        'กรุณาระบุจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 หน้าขึ้นไป เพื่อคำนวณค่าบริการ';
    }
  }
}

updateCostEstimate(requestedPages);

// Interactive recalculate controls inside Estimator Section
const interactivePagesInput = document.getElementById('interactivePages');
const calcCostBtn = document.getElementById('calcCostBtn');

if (interactivePagesInput) {
  interactivePagesInput.value = Number.isInteger(requestedPages) && requestedPages > 0 ? requestedPages : 1;
  interactivePagesInput.addEventListener('input', () => {
    const pages = Number(interactivePagesInput.value);
    updateCostEstimate(pages);
  });
}

if (calcCostBtn && interactivePagesInput) {
  calcCostBtn.addEventListener('click', () => {
    const pages = Number(interactivePagesInput.value);
    updateCostEstimate(pages);
  });
}

// Greet Button in About Section (Preserved)
if (greetButton && greetMessage) {
  greetButton.addEventListener('click', () => {
    const enteredName = (visitorNameInput && visitorNameInput.value.trim()) || displayName;
    greetMessage.textContent = `ยินดีต้อนรับคุณ ${enteredName}!`;
    greetMessage.hidden = false;
  });
}

// --------------------------------------------------------
// [2] FEATURE 03: DARK MODE (ระบบสลับธีม สว่าง / มืด)
// --------------------------------------------------------
const themeToggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.textContent = '☀️';
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดสว่าง');
      themeToggleBtn.setAttribute('title', 'สลับเป็นโหมดสว่าง');
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeIcon) themeIcon.textContent = '🌙';
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', 'สลับเป็นโหมดมืด');
      themeToggleBtn.setAttribute('title', 'สลับเป็นโหมดมืด');
    }
  }
}

// Initialize theme from localStorage or system preference
const savedTheme = localStorage.getItem('nutcha-portfolio-theme');
if (savedTheme) {
  applyTheme(savedTheme);
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
  applyTheme('dark');
} else {
  applyTheme('light');
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    applyTheme(nextTheme);
    try {
      localStorage.setItem('nutcha-portfolio-theme', nextTheme);
    } catch (e) {
      // Ignore localStorage restrictions
    }
  });
}

// --------------------------------------------------------
// [3] FEATURE 01: PROJECT FILTER (ระบบกรองผลงาน)
// --------------------------------------------------------
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Update active state on buttons
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filterValue = btn.getAttribute('data-filter');

      // Filter project cards with smooth fade
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('is-hidden');
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

// --------------------------------------------------------
// [4] FEATURE 04: PROJECT DETAILS MODAL (รายละเอียดผลงาน)
// --------------------------------------------------------
const projectData = {
  'my-profile': {
    title: 'My Profile - เว็บไซต์แนะนำตัวและผลงาน',
    category: 'ดีไซน์ & เว็บไซต์ (Web Design)',
    badge: '💻',
    subtitle: 'ผลงานเว็บไซต์ชิ้นแรกที่พัฒนาด้วยความตั้งใจ',
    description: 'เว็บไซต์แนะนำตัวและแสดงตัวตน พัฒนาขึ้นด้วยเทคโนโลยีเว็บพื้นฐาน Semantic HTML5, Modern CSS3 และ Vanilla JavaScript โดยเน้นการจัดโครงสร้างที่เป็นระเบียบ การใช้ชุดสีที่ทันสมัย และรองรับการแสดงผลทุกหน้าจออย่างสมบูรณ์แบบ',
    features: [
      'ใช้ Semantic HTML5 Elements เพื่อการเข้าถึง (Accessibility) และ SEO ที่ถูกต้อง',
      'ออกแบบ Responsive Web Design สวยงามทั้งบนเดสก์ท็อป แท็บเล็ต และสมาร์ทโฟน',
      'ระบบต้อนรับผู้ใช้งานแบบ Interactive พร้อมบันทึกชื่อผู้เยี่ยมชม',
      'ปุ่มทักทายโต้ตอบและส่วนแสดงคติประจำใจที่แสดงเอกลักษณ์เฉพาะตัว'
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'Flexbox'],
    learnings: 'ได้ฝึกฝนการจัดโครงสร้างหน้าเว็บให้ถูกต้องตามหลักสากล การใช้ CSS Flexbox และ Grid จัดวางเลย์เอาต์ และการใช้ JavaScript Event Listeners ในการสร้างการโต้ตอบกับผู้ใช้งาน'
  },
  'estimator-tool': {
    title: 'Website Cost Estimator - ระบบประเมินราคาพัฒนาเว็บ',
    category: 'เครื่องมือ & ยูทิลิตี้ (Utility Tool)',
    badge: '🧮',
    subtitle: 'เครื่องคำนวณราคาค่าบริการทำเว็บแบบ Real-time',
    description: 'เว็บแอปพลิเคชันยูทิลิตี้สำหรับช่วยลูกค้าคำนวณราคาประเมินเบื้องต้นในการจ้างพัฒนาเว็บไซต์ตามจำนวนหน้าที่ต้องการ คิดราคาคงที่หน้าละ 500 บาท พร้อมระบบตรวจสอบข้อมูลตัวเลขแบบทันที',
    features: [
      'คำนวณราคารวมอัตโนมัติแบบ Real-time ทันทีที่มีการปรับจำนวนหน้า',
      'ตรวจสอบ Validation ป้องกันการกรอกตัวเลขติดลบ ทศนิยม หรือตัวอักษร',
      'จัดฟอร์แมตตัวเลขและสกุลเงินบาทอย่างถูกต้องด้วย Intl.NumberFormat',
      'มีทั้งโหมดตอบรับผ่าน Prompt และฟอร์มกรอกบนหน้าเว็บเพื่อความสะดวก'
    ],
    tags: ['JavaScript ES6', 'DOM API', 'Number Formatting', 'Input Validation'],
    learnings: 'ได้เรียนรู้การจัดการเงื่อนไขทางคณิตศาสตร์ใน JavaScript การผูกอีเวนต์ input / change และการสื่อสารสถานะการคำนวณให้ผู้ใช้งานเข้าใจได้ง่าย'
  },
  'food-finder': {
    title: 'Food Finder Note - คลังค้นหาร้านอร่อยรอบ ม.',
    category: 'เว็บแอปพลิเคชัน (Lifestyle App)',
    badge: '🍜',
    subtitle: 'ต่อยอดจากคติประจำใจ: “ของกินอยู่ที่ไหน อ้ายอยู่ที่นั่น”',
    description: 'เว็บแอปพลิเคชันบันทึกและสุ่มค้นหาร้านอาหารเด็ดรอบสถาบันการศึกษา แก้ปัญหาคิดไม่ออกว่าจะกินอะไรดี โดยออกแบบมาเพื่อสายกินโดยเฉพาะ และเชื่อมโยงกับตัวตนของเจ้าของพอร์ตโฟลิโอ',
    features: [
      'ระบบสุ่มร้านอาหารแบบสุ่ม (Randomizer) พร้อมแสดงเมนูแนะนำประจำร้าน',
      'จัดหมวดหมู่ร้านอาหารตามประเภท เช่น อาหารจานเดียว ชาบู ก๋วยเตี๋ยว และของหวาน',
      'ระบบบันทึกรีวิวและความประทับใจส่วนตัว',
      'การจัดเลย์เอาต์การ์ดร้านอาหารที่สวยงาม ชวนรับประทาน'
    ],
    tags: ['HTML5', 'CSS Grid', 'JavaScript Arrays', 'LocalStorage', 'Mobile UI'],
    learnings: 'ได้ฝึกฝนการจัดการข้อมูล Array of Objects ใน JavaScript การเขียนอัลกอริทึมสุ่มค่าด้วย Math.random() และการออกแบบ UI ที่เป็นมิตรกับผู้ใช้งาน'
  },
  'code-quiz': {
    title: 'Web Dev Quiz & Flashcard - แบบทดสอบความรู้โค้ด',
    category: 'เว็บแอปพลิเคชัน (Education App)',
    badge: '🎯',
    subtitle: 'ระบบทดสอบความรู้พื้นฐาน HTML, CSS และ JavaScript',
    description: 'แบบทดสอบเชิงโต้ตอบสำหรับทบทวนความรู้การพัฒนาเว็บไซต์เบื้องต้น ช่วยให้นักเรียนและผู้เริ่มต้นจดจำแท็ก คำสั่ง และเทคนิคสำคัญได้แม่นยำยิ่งขึ้นผ่านการตอบคำถามแบบจับเวลา',
    features: [
      'ชุดคำถามครอบคลุม HTML Semantic, CSS Selectors & Layouts และ JavaScript Syntax',
      'เฉลยคำตอบพร้อมคำอธิบายความรู้เชิงลึกทันทีที่เลือกตอบ',
      'ระบบคำนวณคะแนนรวมและประเมินระดับความพร้อมของนักพัฒนา',
      'แอนิเมชันตอบสนองที่ลื่นไหลช่วยเพิ่มความน่าสนใจ'
    ],
    tags: ['JavaScript ES6', 'State Management', 'CSS Animations', 'Accessible UI'],
    learnings: 'เข้าใจการจัดการสถานะ (State) ของแอปพลิเคชันใน Vanilla JavaScript การเขียนเงื่อนไขตรวจสอบคำตอบ และการสร้าง Micro-interactions เพื่อยกระดับประสบการณ์ผู้ใช้'
  }
};

const projectModal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalBadge = document.getElementById('modalBadge');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalDescription = document.getElementById('modalDescription');
const modalFeatures = document.getElementById('modalFeatures');
const modalTags = document.getElementById('modalTags');
const modalLearnings = document.getElementById('modalLearnings');
const modalDemoArea = document.getElementById('modalDemoArea');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalFooterCloseBtn = document.getElementById('modalFooterCloseBtn');
let lastFocusedElement = null;

// ========================================================
// LIVE INTERACTIVE DEMOS FOR MODAL
// ========================================================
function renderModalDemo(projectId) {
  if (!modalDemoArea) return;

  if (projectId === 'my-profile') {
    modalDemoArea.innerHTML = `
      <div class="demo-profile-box">
        <div class="demo-app-title"><span>👩‍💻</span> ปรับแต่งการ์ดแนะนำตัวของคุณ (Interactive Card Builder)</div>
        <div class="demo-control-row">
          <label style="font-size:13px; font-weight:600;">เลือกอารมณ์/Emoji:</label>
          <div style="display:flex; gap:8px;">
            <button type="button" class="stepper-btn demo-avatar-opt" data-emoji="👩‍💻">👩‍💻</button>
            <button type="button" class="stepper-btn demo-avatar-opt" data-emoji="🍜">🍜</button>
            <button type="button" class="stepper-btn demo-avatar-opt" data-emoji="✨">✨</button>
            <button type="button" class="stepper-btn demo-avatar-opt" data-emoji="🌸">🌸</button>
          </div>
        </div>
        <div class="demo-control-row">
          <input type="text" id="demoVisitorGreet" class="cute-input" placeholder="พิมพ์ข้อความของคุณ..." value="สวัสดีค่ะ! ยินดีที่ได้รู้จักทุกคนนะคะ ✨" style="font-size:13px;">
        </div>
        <div id="demoLiveCardPreview" style="padding:16px; border-radius:14px; background:var(--bg-card); border:1px solid var(--line); display:flex; align-items:center; gap:12px;">
          <span id="demoCardEmoji" style="font-size:36px;">👩‍💻</span>
          <div>
            <strong style="display:block; font-size:14px; color:var(--ink);">Nutcha Luoongkeaw (68219010007)</strong>
            <p id="demoCardMsg" style="margin:4px 0 0; font-size:13px; color:var(--purple); font-weight:600;">สวัสดีค่ะ! ยินดีที่ได้รู้จักทุกคนนะคะ ✨</p>
          </div>
        </div>
      </div>
    `;

    const avatarBtns = modalDemoArea.querySelectorAll('.demo-avatar-opt');
    const demoCardEmoji = modalDemoArea.querySelector('#demoCardEmoji');
    const demoVisitorGreet = modalDemoArea.querySelector('#demoVisitorGreet');
    const demoCardMsg = modalDemoArea.querySelector('#demoCardMsg');

    avatarBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (demoCardEmoji) demoCardEmoji.textContent = btn.getAttribute('data-emoji');
      });
    });

    if (demoVisitorGreet && demoCardMsg) {
      demoVisitorGreet.addEventListener('input', () => {
        demoCardMsg.textContent = demoVisitorGreet.value || 'ยินดีต้อนรับสู่พื้นที่ของฉัน ✿';
      });
    }
  } else if (projectId === 'estimator-tool') {
    modalDemoArea.innerHTML = `
      <div class="demo-calc-box">
        <div class="demo-app-title"><span>🧮</span> คำนวณราคาโปรเจกต์แบบละเอียด (Full Package Calculator)</div>
        <div class="demo-control-row">
          <label style="font-size:13px; font-weight:600;">จำนวนหน้าที่ต้องการ (500 ฿ / หน้า):</label>
          <input type="number" id="demoPagesInput" class="cute-num-input" min="1" max="50" value="3" style="width:70px;">
        </div>
        <div class="demo-addon-list">
          <label class="demo-checkbox-label">
            <input type="checkbox" id="demoAddonDark" class="demo-addon" data-price="500">
            <span>🌓 ระบบ Dark Mode (+500 ฿)</span>
          </label>
          <label class="demo-checkbox-label">
            <input type="checkbox" id="demoAddonForm" class="demo-addon" data-price="400">
            <span>📩 แบบฟอร์มติดต่อ (+400 ฿)</span>
          </label>
          <label class="demo-checkbox-label">
            <input type="checkbox" id="demoAddonFilter" class="demo-addon" data-price="300">
            <span>🔍 ระบบกรองผลงาน (+300 ฿)</span>
          </label>
          <label class="demo-checkbox-label">
            <input type="checkbox" checked disabled>
            <span>📱 Responsive Design (ฟรี!)</span>
          </label>
        </div>
        <div class="demo-bill-summary">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:14px; font-weight:600; color:var(--muted);">ประมาณการค่าบริการสุทธิ:</span>
            <span class="demo-total-price" id="demoTotalPrice">1,500 บาท</span>
          </div>
        </div>
      </div>
    `;

    const demoPagesInput = modalDemoArea.querySelector('#demoPagesInput');
    const demoTotalPrice = modalDemoArea.querySelector('#demoTotalPrice');
    const demoAddons = modalDemoArea.querySelectorAll('.demo-addon');

    function calculateDemoTotal() {
      let pages = Number(demoPagesInput.value) || 1;
      if (pages < 1) pages = 1;
      let total = pages * 500;
      demoAddons.forEach(cb => {
        if (cb.checked) {
          total += Number(cb.getAttribute('data-price')) || 0;
        }
      });
      if (demoTotalPrice) {
        demoTotalPrice.textContent = total.toLocaleString('th-TH') + ' บาท';
      }
    }

    if (demoPagesInput) demoPagesInput.addEventListener('input', calculateDemoTotal);
    demoAddons.forEach(cb => cb.addEventListener('change', calculateDemoTotal));
    calculateDemoTotal();
  } else if (projectId === 'food-finder') {
    const foodList = [
      { emoji: '🍜', name: 'ก๋วยเตี๋ยวต้มยำหมูกรอบ', place: 'ร้านป้าพร หน้า ม.', price: '50 ฿' },
      { emoji: '🍛', name: 'ข้าวกะเพราหมูกรอบไข่ดาว', place: 'ครัวคุณลุง ซอย 3', price: '60 ฿' },
      { emoji: '🥘', name: 'ชาบูหม้อไฟสไตล์เกาหลี', place: 'Shabu Cozy ข้างมอ', price: '219 ฿' },
      { emoji: '🧋', name: 'ชานมไต้หวันพ่นไฟไข่มุก', place: 'ร้าน Bubble Tea ริมทาง', price: '45 ฿' },
      { emoji: '🍗', name: 'ไก่ทอดเกาหลีซอสกระเทียม', place: 'Chicky Cafe', price: '89 ฿' },
      { emoji: '🧇', name: 'วาฟเฟิลเนยสดราดน้ำผึ้ง', place: 'Sweet Corner', price: '40 ฿' }
    ];

    modalDemoArea.innerHTML = `
      <div class="demo-food-box">
        <div class="demo-app-title"><span>🍜</span> สุ่มเมนูอาหารและบันทึกร้านโปรด (Food Randomizer)</div>
        <div class="demo-food-display" id="demoFoodDisplay">
          <span class="demo-food-emoji-lg" id="demoFoodEmoji">🍜</span>
          <div>
            <strong style="display:block; font-size:16px; color:var(--ink);" id="demoFoodName">ก๋วยเตี๋ยวต้มยำหมูกรอบ</strong>
            <span style="font-size:13px; color:var(--purple); font-weight:600;" id="demoFoodPlace">ร้านป้าพร หน้า ม. · 50 ฿</span>
          </div>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="button primary cute-btn-sm" id="demoRollFoodBtn">
            <span>🎲 สุ่มมื้อนี้กินอะไรดี?</span>
          </button>
          <button type="button" class="button secondary cute-btn-sm" id="demoSaveFoodBtn">
            <span>⭐ บันทึกเป็นเมนูโปรด</span>
          </button>
        </div>
        <div style="margin-top:14px;">
          <strong style="font-size:13px; color:var(--ink);">รายการที่บันทึกไว้:</strong>
          <ul class="demo-food-fav-list" id="demoFoodFavs">
            <li>🍜 ก๋วยเตี๋ยวต้มยำหมูกรอบ (ร้านป้าพร หน้า ม.)</li>
          </ul>
        </div>
      </div>
    `;

    const demoFoodEmoji = modalDemoArea.querySelector('#demoFoodEmoji');
    const demoFoodName = modalDemoArea.querySelector('#demoFoodName');
    const demoFoodPlace = modalDemoArea.querySelector('#demoFoodPlace');
    const demoRollFoodBtn = modalDemoArea.querySelector('#demoRollFoodBtn');
    const demoSaveFoodBtn = modalDemoArea.querySelector('#demoSaveFoodBtn');
    const demoFoodFavs = modalDemoArea.querySelector('#demoFoodFavs');

    let currentFood = foodList[0];

    if (demoRollFoodBtn) {
      demoRollFoodBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * foodList.length);
        currentFood = foodList[randomIndex];
        demoFoodEmoji.textContent = currentFood.emoji;
        demoFoodName.textContent = currentFood.name;
        demoFoodPlace.textContent = currentFood.place + ' · ' + currentFood.price;
      });
    }

    if (demoSaveFoodBtn && demoFoodFavs) {
      demoSaveFoodBtn.addEventListener('click', () => {
        const li = document.createElement('li');
        li.textContent = `${currentFood.emoji} ${currentFood.name} (${currentFood.place})`;
        demoFoodFavs.appendChild(li);
      });
    }
  } else if (projectId === 'code-quiz') {
    const questions = [
      {
        q: '1. แท็ก HTML ใดใช้สำหรับหัวข้อที่มีความสำคัญสูงสุด?',
        options: ['<h6>', '<p>', '<h1>', '<header>'],
        correct: 2,
        exp: 'แท็ก <h1> ใช้ระบุหัวข้อระดับ 1 ซึ่งเป็นหัวข้อหลักที่สำคัญที่สุดในหน้าเว็บ'
      },
      {
        q: '2. ใน CSS คุณสมบัติใดใช้กำหนด "ระยะห่างภายใน" กล่อง?',
        options: ['margin', 'padding', 'border', 'spacing'],
        correct: 1,
        exp: 'padding คือระยะห่างภายในระหว่างเนื้อหากับเส้นขอบ (margin คือระยะห่างภายนอก)'
      },
      {
        q: '3. คำสั่ง JavaScript ใดใช้ดักฟังเหตุการณ์การคลิก?',
        options: ['addEventListener("click", ...)', 'onClick()', 'select("click")', 'listenClick()'],
        correct: 0,
        exp: 'addEventListener เป็นวิธีมาตรฐานในการผูก Event Listener กับองค์ประกอบ DOM'
      }
    ];

    let currentQ = 0;
    let score = 0;

    function renderQuizQ() {
      const qData = questions[currentQ];
      modalDemoArea.innerHTML = `
        <div class="demo-quiz-box">
          <div class="demo-app-title">
            <span>🎯</span> แบบทดสอบความรู้โค้ด (ข้อที่ ${currentQ + 1}/${questions.length})
            <span style="margin-left:auto; font-size:12px; background:var(--purple-light); padding:3px 10px; border-radius:12px; color:var(--purple);">คะแนน: ${score}</span>
          </div>
          <p style="font-weight:700; font-size:14px; margin-bottom:12px; color:var(--ink);">${qData.q}</p>
          <div style="display:flex; flex-direction:column; gap:8px;" id="demoQuizOptions">
            ${qData.options.map((opt, i) => `
              <button type="button" class="button secondary" style="justify-content:flex-start; text-align:left; padding:10px 16px; border-radius:10px;" data-idx="${i}">
                ${opt}
              </button>
            `).join('')}
          </div>
          <div id="demoQuizFeedback" style="margin-top:12px; font-size:13px; font-weight:600; min-height:22px;"></div>
        </div>
      `;

      const optBtns = modalDemoArea.querySelectorAll('#demoQuizOptions button');
      const feedback = modalDemoArea.querySelector('#demoQuizFeedback');

      optBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-idx'));
          optBtns.forEach(b => b.disabled = true);

          if (idx === qData.correct) {
            score++;
            btn.style.background = '#10b981';
            btn.style.color = '#fff';
            feedback.innerHTML = `<span style="color:#10b981;">✓ ถูกต้อง! ${qData.exp}</span>`;
          } else {
            btn.style.background = '#ef4444';
            btn.style.color = '#fff';
            optBtns[qData.correct].style.background = '#10b981';
            optBtns[qData.correct].style.color = '#fff';
            feedback.innerHTML = `<span style="color:#ef4444;">✕ ยังไม่ถูกต้อง: ${qData.exp}</span>`;
          }

          setTimeout(() => {
            currentQ++;
            if (currentQ < questions.length) {
              renderQuizQ();
            } else {
              modalDemoArea.innerHTML = `
                <div style="text-align:center; padding:20px;">
                  <span style="font-size:48px;">🎉</span>
                  <h3 style="margin:10px 0; color:var(--purple);">ทดสอบเสร็จสิ้น!</h3>
                  <p style="font-size:16px; font-weight:700; color:var(--ink);">คุณได้คะแนน ${score} / ${questions.length} คะแนน</p>
                  <button type="button" class="button primary cute-btn" id="demoRestartQuizBtn" style="margin-top:14px;">
                    <span>ทำใหม่อีกครั้ง ↻</span>
                  </button>
                </div>
              `;
              const restartBtn = modalDemoArea.querySelector('#demoRestartQuizBtn');
              if (restartBtn) {
                restartBtn.addEventListener('click', () => {
                  currentQ = 0;
                  score = 0;
                  renderQuizQ();
                });
              }
            }
          }, 1500);
        });
      });
    }

    renderQuizQ();
  }
}

function openProjectModal(projectId) {
  const data = projectData[projectId];
  if (!data || !projectModal) return;

  lastFocusedElement = document.activeElement;

  modalTitle.textContent = data.title;
  modalCategory.textContent = data.category;
  modalBadge.textContent = data.badge;
  modalSubtitle.textContent = data.subtitle;
  modalDescription.textContent = data.description;
  modalLearnings.textContent = data.learnings;

  // Render Features List
  modalFeatures.innerHTML = '';
  data.features.forEach((feature) => {
    const li = document.createElement('li');
    li.textContent = feature;
    modalFeatures.appendChild(li);
  });

  // Render Tech Stack Tags
  modalTags.innerHTML = '';
  data.tags.forEach((tag) => {
    const li = document.createElement('li');
    li.textContent = tag;
    modalTags.appendChild(li);
  });

  // Render Live Interactive Demo Sandbox
  renderModalDemo(projectId);

  // Open modal
  projectModal.classList.add('is-open');
  projectModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  if (modalCloseBtn) modalCloseBtn.focus();
}

// ========================================================
// LIVE INTERACTIVE CARD WIDGETS ON HOMEPAGE
// ========================================================
function initCardLiveWidgets() {
  // 1. Profile Likes Counter on Card 1
  const cardLikeBtn = document.getElementById('cardLikeBtn');
  const cardLikesCount = document.getElementById('cardLikesCount');
  if (cardLikeBtn && cardLikesCount) {
    let likes = 24;
    cardLikeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      likes++;
      cardLikesCount.textContent = likes;
      cardLikeBtn.style.transform = 'scale(1.1)';
      setTimeout(() => { cardLikeBtn.style.transform = 'scale(1)'; }, 180);
    });
  }

  // 2. Interactive Page Stepper on Card 2
  const miniMinusPage = document.getElementById('miniMinusPage');
  const miniPlusPage = document.getElementById('miniPlusPage');
  const miniPageVal = document.getElementById('miniPageVal');
  const miniTotalVal = document.getElementById('miniTotalVal');
  if (miniMinusPage && miniPlusPage && miniPageVal && miniTotalVal) {
    let pages = 2;
    function updateMiniCardTotal() {
      miniPageVal.textContent = `${pages} หน้า`;
      miniTotalVal.textContent = (pages * 500).toLocaleString('th-TH');
    }
    miniMinusPage.addEventListener('click', (e) => {
      e.stopPropagation();
      if (pages > 1) {
        pages--;
        updateMiniCardTotal();
      }
    });
    miniPlusPage.addEventListener('click', (e) => {
      e.stopPropagation();
      if (pages < 50) {
        pages++;
        updateMiniCardTotal();
      }
    });
  }

  // 3. Interactive Food Picker on Card 3
  const miniRollFoodBtn = document.getElementById('miniRollFoodBtn');
  const miniFoodEmoji = document.getElementById('miniFoodEmoji');
  const miniFoodName = document.getElementById('miniFoodName');
  const miniFoodPlace = document.getElementById('miniFoodPlace');
  const miniFoodCard = document.getElementById('miniFoodCard');
  if (miniRollFoodBtn && miniFoodEmoji && miniFoodName && miniFoodPlace) {
    const quickFoods = [
      { emoji: '🍜', name: 'ก๋วยเตี๋ยวต้มยำพิเศษ', place: 'ร้านป้าพร หน้า ม. · 50 ฿' },
      { emoji: '🍛', name: 'กะเพราหมูกรอบไข่ดาว', place: 'ครัวคุณลุง ซอย 3 · 60 ฿' },
      { emoji: '🥘', name: 'ชาบูหม้อไฟสไตล์เกาหลี', place: 'Shabu Cozy · 219 ฿' },
      { emoji: '🧋', name: 'ชานมไข่มุกหวาน 50%', place: 'Bubble Tea Bar · 45 ฿' },
      { emoji: '🍗', name: 'ไก่ทอดกรอบซอสการ์ลิค', place: 'Chicky Cafe · 79 ฿' },
      { emoji: '🍣', name: 'ข้าวหน้าแซลมอนเทริยากิ', place: 'ร้านอาหารญี่ปุ่นมินิ · 89 ฿' }
    ];
    let foodIdx = 0;
    miniRollFoodBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      foodIdx = (foodIdx + 1) % quickFoods.length;
      const f = quickFoods[foodIdx];
      miniFoodEmoji.textContent = f.emoji;
      miniFoodName.textContent = f.name;
      miniFoodPlace.textContent = f.place;
      if (miniFoodCard) {
        miniFoodCard.style.transform = 'scale(0.96)';
        setTimeout(() => { miniFoodCard.style.transform = 'scale(1)'; }, 150);
      }
    });
  }

  // 4. Interactive Mini Quiz on Card 4
  const miniQuizBtns = document.querySelectorAll('#miniQuizBtns .mini-q-btn');
  const miniQuizResult = document.getElementById('miniQuizResult');
  if (miniQuizBtns.length > 0 && miniQuizResult) {
    miniQuizBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isCorrect = btn.getAttribute('data-correct') === 'true';
        miniQuizBtns.forEach(b => {
          b.classList.remove('ans-correct', 'ans-wrong');
        });
        if (isCorrect) {
          btn.classList.add('ans-correct');
          miniQuizResult.innerHTML = '<span style="color:#10b981;">✓ ถูกต้อง! &lt;a&gt; ใช้ทำลิงก์ เก่งมาก 🎉</span>';
        } else {
          btn.classList.add('ans-wrong');
          miniQuizResult.innerHTML = '<span style="color:#ef4444;">✕ ยังไม่ใช่น้า ลองเลือก &lt;a&gt; ดูสิ ✨</span>';
        }
      });
    });
  }
}

// Initialize on page load
initCardLiveWidgets();


function closeProjectModal() {
  if (!projectModal) return;
  projectModal.classList.remove('is-open');
  projectModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

// Bind detail buttons
const viewDetailBtns = document.querySelectorAll('.btn-view-details');
viewDetailBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const projectId = btn.getAttribute('data-project');
    openProjectModal(projectId);
  });
});

if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
if (modalFooterCloseBtn) modalFooterCloseBtn.addEventListener('click', closeProjectModal);

// Close on backdrop click
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });
}

// Close on Escape key press
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal && projectModal.classList.contains('is-open')) {
    closeProjectModal();
  }
});

// --------------------------------------------------------
// [5] FEATURE 02: CONTACT FORM & VALIDATION ALERTS
// --------------------------------------------------------
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactMessage = document.getElementById('contactMessage');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
const contactSuccessAlert = document.getElementById('contactSuccessAlert');
const contactSuccessMessage = document.getElementById('contactSuccessMessage');

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

function checkFieldValidation(input, isValid) {
  if (isValid) {
    input.classList.remove('is-invalid');
  } else {
    input.classList.add('is-invalid');
  }
  return isValid;
}

// Real-time error clearing when user types
if (contactName) {
  contactName.addEventListener('input', () => {
    if (contactName.value.trim().length >= 2) {
      contactName.classList.remove('is-invalid');
    }
  });
}

if (contactEmail) {
  contactEmail.addEventListener('input', () => {
    if (validateEmail(contactEmail.value)) {
      contactEmail.classList.remove('is-invalid');
    }
  });
}

if (contactMessage) {
  contactMessage.addEventListener('input', () => {
    if (contactMessage.value.trim().length >= 10) {
      contactMessage.classList.remove('is-invalid');
    }
  });
}

// Form Submission handling
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameVal = contactName ? contactName.value.trim() : '';
    const emailVal = contactEmail ? contactEmail.value.trim() : '';
    const messageVal = contactMessage ? contactMessage.value.trim() : '';

    const isNameValid = checkFieldValidation(contactName, nameVal.length >= 2);
    const isEmailValid = checkFieldValidation(contactEmail, validateEmail(emailVal));
    const isMessageValid = checkFieldValidation(contactMessage, messageVal.length >= 10);

    // If any required field is invalid, focus the first failing field
    if (!isNameValid) {
      contactName.focus();
      return;
    }
    if (!isEmailValid) {
      contactEmail.focus();
      return;
    }
    if (!isMessageValid) {
      contactMessage.focus();
      return;
    }

    // Form is completely valid -> Simulate successful submission
    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.innerHTML = '<span>กำลังส่งข้อความ...</span> <span aria-hidden="true">⏳</span>';
    }

    setTimeout(() => {
      // Show success alert
      if (contactSuccessAlert && contactSuccessMessage) {
        contactSuccessMessage.textContent =
          `✓ ส่งข้อความสำเร็จ! ขอบคุณคุณ ${nameVal} ที่ติดต่อเข้ามา ฉันจะตอบกลับทาง ${emailVal} โดยเร็วที่สุดค่ะ`;
        contactSuccessAlert.classList.add('is-visible');

        // Scroll smoothly to success alert
        contactSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      // Reset form fields
      contactForm.reset();

      // Restore submit button
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.innerHTML = '<span>ส่งข้อความ</span> <span aria-hidden="true">✉</span>';
      }

      // Automatically hide alert after 8 seconds
      setTimeout(() => {
        if (contactSuccessAlert) {
          contactSuccessAlert.classList.remove('is-visible');
        }
      }, 8000);
    }, 500);
  });
}
