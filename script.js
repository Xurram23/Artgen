// Tab o'tish
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        tab.classList.add('active');
        document.getElementById(tab.dataset.tab).classList.add('active');
    });
});

// Rasm generatsiya
async function generateImage() {
    const prompt = document.getElementById('imagePrompt').value;
    const model = document.getElementById('imageModel').value;
    const ratio = document.getElementById('imageRatio').value;
    const resultDiv = document.getElementById('imageResult');
    
    if (!prompt) {
        alert('Iltimos, rasm tasvirini kiriting!');
        return;
    }
    
    resultDiv.innerHTML = '<p>⏳ Generatsiya qilinmoqda...</p>';
    
    // Bu yerda bot API ga so'rov yuboriladi
    // Hozircha demo ko'rinish
    setTimeout(() => {
        resultDiv.innerHTML = '<p>✅ Rasm tayyor! (Demo rejim)</p>';
    }, 2000);
}

// Video generatsiya
async function generateVideo() {
    const prompt = document.getElementById('videoPrompt').value;
    const ratio = document.getElementById('videoRatio').value;
    const resultDiv = document.getElementById('videoResult');
    
    if (!prompt) {
        alert('Iltimos, video tasvirini kiriting!');
        return;
    }
    
    resultDiv.innerHTML = '<p>⏳ Generatsiya qilinmoqda...</p>';
    
    setTimeout(() => {
        resultDiv.innerHTML = '<p>✅ Video tayyor! (Demo rejim)</p>';
    }, 3000);
}

// Musiqa generatsiya
async function generateMusic() {
    const prompt = document.getElementById('musicPrompt').value;
    const length = document.getElementById('musicLength').value;
    const resultDiv = document.getElementById('musicResult');
    
    if (!prompt) {
        alert('Iltimos, musiqa tasvirini kiriting!');
        return;
    }
    
    resultDiv.innerHTML = '<p>⏳ Generatsiya qilinmoqda...</p>';
    
    setTimeout(() => {
        resultDiv.innerHTML = '<p>✅ Musiqa tayyor! (Demo rejim)</p>';
    }, 2500);
}

// Shorts yaratish
async function createShorts() {
    const url = document.getElementById('shortsUrl').value;
    const count = document.getElementById('shortsCount').value;
    const resultDiv = document.getElementById('shortsResult');
    
    if (!url) {
        alert('Iltimos, video linkini kiriting!');
        return;
    }
    
    resultDiv.innerHTML = '<p>⏳ Shorts yaratilinmoqda...</p>';
    
    setTimeout(() => {
        resultDiv.innerHTML = `<p>✅ ${count} ta shorts yaratildi! (Demo rejim)</p>`;
    }, 5000);
}

// Token xarid
function buyTokens() {
    // Telegram to'lov sahifasiga yo'naltirish
    window.location.href = 'https://t.me/mira?start=buy';
}

// Wallet ochish
function openWallet() {
    // TON wallet sahifasiga yo'naltirish
    window.location.href = 'https://t.me/mira?start=wallet';
}
