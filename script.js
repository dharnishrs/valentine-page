
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");
const toast = document.getElementById("tease-toast");
const music = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");

let noClickCount = 0;

const teaseMessages = [
    "Are you sure? 🥺",
    "Think again... 💔",
    "Don't break my heart 😭",
    "Please? 💕",
    "I'll be sad 😢"
];

yesBtn.addEventListener("click", () => {
    document.body.innerHTML = `
        <div style="margin-top:150px; font-family:'Nunito',sans-serif; text-align:center;">
            <h1 style="color:white;">YAYYY 💖</h1>
            <h2 style="color:white;">Best choice ever, Mariane! 💕</h2>
        </div>
    `;
    music.play();
});

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    toast.textContent = teaseMessages[noClickCount % teaseMessages.length];
    noClickCount++;
});

musicToggle.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        musicToggle.textContent = "🔊";
    } else {
        music.pause();
        musicToggle.textContent = "🔇";
    }
});
