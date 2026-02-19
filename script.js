// 1. TEMPORIZADOR DE URGENCIA
let timeLeft = 599; // 9 minutos 59 segundos
const timerDisplay = document.getElementById('timer');

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    if (timeLeft > 0) timeLeft--;
}
setInterval(updateTimer, 1000);

// 2. NOTIFICACIONES DE VENTA (Social Proof)
const userNames = ["Andrés F.", "Lucía M.", "Jorge V.", "Elena S.", "Cristian T.", "Paola B."];
const notification = document.getElementById('sales-notification');
const notifName = document.getElementById('notif-name');

function triggerNotification() {
    const randomName = userNames[Math.floor(Math.random() * userNames.length)];
    notifName.innerText = `${randomName} acaba de comprar la plantilla`;
    
    // Subir notificación
    notification.style.transform = "translateY(0)";
    
    // Bajar notificación después de 4 segundos
    setTimeout(() => {
        notification.style.transform = "translateY(160px)";
    }, 4000);
}

// Inicia notificaciones aleatorias cada 12-20 segundos
setTimeout(triggerNotification, 5000);
setInterval(triggerNotification, 18000);

// 3. REVELAR CUPÓN
const couponBtn = document.getElementById('revealCouponBtn');
const couponBox = document.getElementById('couponDisplay');

couponBtn.addEventListener('click', () => {
    couponBtn.style.display = 'none';
    couponBox.classList.remove('hidden');
});

// 4. COPIAR CUPÓN
document.getElementById('copyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponCode').innerText;
    navigator.clipboard.writeText(code);
    const msg = document.getElementById('copyMessage');
    msg.classList.remove('hidden');
    setTimeout(() => msg.classList.add('hidden'), 2000);
});

// 5. EFECTO REVEAL (Aparecer al hacer scroll)
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            el.classList.add('active');
        }
    });
});