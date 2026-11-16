const greetButton = document.getElementById('greetButton');
const greetMessage = document.getElementById('greetMessage');
const estimateButton = document.getElementById('estimateButton');
const estimateMessage = document.getElementById('estimateMessage');

greetButton.addEventListener('click', () => {
    const visitorName = prompt('กรุณากรอกชื่อของคุณ');

    if (visitorName === null) {
        return;
    }

    const trimmedName = visitorName.trim();
    greetMessage.textContent = trimmedName
        ? `ยินดีต้อนรับคุณ ${trimmedName} เข้าสู่เว็บไซต์ Portfolio ของฉัน`
        : 'กรุณากรอกชื่อเพื่อรับข้อความต้อนรับ';
    greetMessage.hidden = false;
});

estimateButton.addEventListener('click', () => {
    const pageCountInput = prompt('กรุณาระบุจำนวนหน้าที่ต้องการ');

    if (pageCountInput === null) {
        return;
    }

    const pageCount = Number(pageCountInput);
    if (!Number.isInteger(pageCount) || pageCount <= 0) {
        estimateMessage.textContent = 'กรุณากรอกจำนวนหน้าเป็นจำนวนเต็มตั้งแต่ 1 หน้าขึ้นไป';
        estimateMessage.hidden = false;
        return;
    }

    const totalCost = pageCount * 500;
    const formattedPageCount = new Intl.NumberFormat('th-TH').format(pageCount);
    const formattedTotalCost = new Intl.NumberFormat('th-TH').format(totalCost);
    estimateMessage.textContent = `จำนวน ${formattedPageCount} หน้า · ค่าบริการรวม ${formattedTotalCost} บาท`;
    estimateMessage.hidden = false;
});