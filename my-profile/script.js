const welcomeMessage = document.getElementById('welcomeMessage');
const welcomeForm = document.getElementById('welcomeForm');
const visitorNameInput = document.getElementById('visitorName');
const estimateResult = document.getElementById('estimateResult');
const estimatorSection = document.getElementById('estimator');
const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');

const visitorName = prompt('กรุณากรอกชื่อของคุณ');
const displayName = visitorName && visitorName.trim()
  ? visitorName.trim()
  : 'ผู้เยี่ยมชม';

visitorNameInput.value = visitorName && visitorName.trim()
  ? visitorName.trim()
  : '';

welcomeMessage.textContent =
  `ยินดีต้อนรับคุณ ${displayName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`;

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

const requestedPages = Number(
  prompt('ต้องการให้พัฒนาเว็บไซต์กี่หน้า?', '1')
);

if (Number.isInteger(requestedPages) && requestedPages > 0) {
  const totalCost = requestedPages * 500;
  estimateResult.textContent =
    `จำนวน ${requestedPages} หน้า · ค่าบริการรวม ${totalCost.toLocaleString('th-TH')} บาท`;
} else {
  estimateResult.textContent =
    'กรุณาระบุจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 หน้าขึ้นไป เพื่อคำนวณค่าบริการ';
}

estimatorSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

greetButton.addEventListener('click', () => {
  const enteredName = visitorNameInput.value.trim() || displayName;
  greetMessage.textContent = `ยินดีต้อนรับคุณ ${enteredName}!`;
  greetMessage.hidden = false;
});