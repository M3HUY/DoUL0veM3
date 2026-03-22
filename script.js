let yesSize = 1;

function moveButton() {
    const noBtn = document.getElementById('no-btn');
    const yesBtn = document.getElementById('yes-btn');
    
    // 1. Move the No button randomly
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    
    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // 2. Make the Yes button grow
    yesSize += 0.2; 
    yesBtn.style.transform = `scale(${yesSize})`;

    // 3. Update text slightly
    document.getElementById('question').innerHTML = "Wait, click Yes! 🥺";
}

function celebrate() {
    // 1. Play Music
    const music = document.getElementById('bg-music');
    music.play();

    // 2. Swap Bear to bear2.gif and change text
    document.getElementById('bear-img').src = "bear2.gif";
    document.getElementById('question').innerHTML = "I Love You Too! ❤️";

    // 3. Cleanup: Hide No button and stop Yes button scaling
    document.getElementById('no-btn').style.display = "none";
    const yesBtn = document.getElementById('yes-btn');
    yesBtn.style.transform = "scale(1)";
    yesBtn.style.animation = "none";

    // 4. Fire Confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    // 5. Start Heart Drop
    for (let i = 0; i < 40; i++) {
        setTimeout(createHeart, i * 150);
    }
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's';
    document.body.appendChild(heart);
    setTimeout(() => { heart.remove(); }, 5000);
}