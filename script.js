
/* ==========================================
   HAPPY BIRTHDAY MAU ❤️
   COMPLETE SCRIPT.JS
========================================== */


/* ---------- FLOATING LOVE MESSAGES ---------- */

const tapMessages = [
    "Mau 💗",
    "I LOVE YOU MAUUU ❤️",
    "My Baby 🎀",
    "Mauuuuu 🥹",
    "Love You Forever 💕",
    "My Favourite Human 🌙",
    "Forever Yours 💗",
    "My Cutieeee 🧸"
];

document.addEventListener("click", function(event) {
    if (event.target.closest("#musicButton")) return;

    const layer = document.getElementById("magicLayer");
    if (!layer) return;

    const popup = document.createElement("span");
    popup.className = "mau-pop";
    popup.textContent =
        tapMessages[Math.floor(Math.random() * tapMessages.length)];

    popup.style.left =
        Math.max(5, Math.min(event.clientX, window.innerWidth - 180)) + "px";

    popup.style.top = Math.max(20, event.clientY - 10) + "px";

    layer.appendChild(popup);
    setTimeout(() => popup.remove(), 1800);
});


/* ---------- PAGE NAVIGATION ---------- */

function goTo(number) {
    document.querySelectorAll(".page").forEach(function(page) {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById("page" + number);

    if (nextPage) {
        nextPage.classList.add("active");
        window.scrollTo(0, 0);
    } else {
        console.error("Page not found: page" + number);
    }
}


/* ---------- MUSIC: TUM HO, SAIYAARA ---------- */

const birthdaySong = document.getElementById("birthdaySong");
let musicStarted = false;
let musicPending = false;

function startMusic() {
    if (!birthdaySong || musicPending || musicStarted) return;

    musicPending = true;

    function playFromStartPoint() {
        birthdaySong.currentTime = 210;

        birthdaySong.play()
            .then(function() {
                musicStarted = true;
                musicPending = false;
                updateMusicButton();
            })
            .catch(function(error) {
                musicPending = false;
                console.log("Music playback error:", error);
            });
    }

    if (birthdaySong.readyState >= 1) {
        playFromStartPoint();
    } else {
        birthdaySong.addEventListener(
            "loadedmetadata",
            playFromStartPoint,
            { once: true }
        );

        birthdaySong.load();
    }
}

function toggleMusic() {
    if (!birthdaySong) return;

    if (birthdaySong.paused) {
        if (musicStarted) {
            birthdaySong.play()
                .then(updateMusicButton)
                .catch(error => console.log(error));
        } else {
            startMusic();
        }
    } else {
        birthdaySong.pause();
        updateMusicButton();
    }
}

function updateMusicButton() {
    const button = document.getElementById("musicButton");

    if (button && birthdaySong) {
        button.textContent = birthdaySong.paused
            ? "🎵 PLAY MUSIC"
            : "🎵 PAUSE MUSIC";
    }
}


/* ---------- FIRST PAGE ---------- */

function beginSurprise() {
    startMusic();
    goTo(2);
}


/* ---------- YES / NO ---------- */

function acceptGift() {
    startMusic();
    goTo(4);

    setTimeout(function() {
        goTo(5);
    }, 5000);
}

function showHowDare() {
    goTo(3);
}

function moveNoButton() {
    // NO button remains clickable.
}


/* ---------- LOVE QUOTES ---------- */

const loveQuotes = [
    "You are my favourite notification. 💗",
    "Every little moment with you is special. 🎀",
    "You make my world magical. ✨",
    "My favourite place is beside you. 🥹",
    "You are my today and all my tomorrows. ❤️",
    "I would choose you in every lifetime. 🌙"
];

let quoteIndex = 0;

function nextQuote() {
    const quoteElement =
        document.getElementById("quoteText") ||
        document.getElementById("loveQuote");

    if (!quoteElement) return;

    quoteElement.textContent = loveQuotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % loveQuotes.length;
}


/* ---------- MAGIC BOX ---------- */

const magicMessages = [
    "You are my favourite person, Mau! 💗",
    "I LOVE YOU SO MUCHHH! ❤️",
    "You make my heart smile. 🥹",
    "Forever and always, my Mau! 🎀",
    "You are my little universe. 🌙",
    "A little magic, just for you! ✨"
];

let magicIndex = 0;

function openMagicBox() {
    const message =
        document.getElementById("magicMessage") ||
        document.getElementById("magicText");

    const box = document.getElementById("magicBox");

    if (box) {
        box.classList.toggle("opened");
    }

    if (message) {
        message.textContent = magicMessages[magicIndex];
        message.style.display = "block";
    }

    magicIndex = (magicIndex + 1) % magicMessages.length;
}


/* ---------- SECRET PASSWORD ---------- */

function checkPassword() {
    const input = document.getElementById("secretPassword");
    const message = document.getElementById("passwordMessage");

    if (!input) return;

    const password = input.value.trim();

    if (password === "1608" || password === "0816") {
        if (message) {
            message.textContent = "Unlocked! I LOVE YOU MAU 💗";
        }

        goTo(9);
    } else {
        if (message) {
            message.textContent =
                "Wrong password, Mau! Try again 🥺💗";
        }

        input.value = "";
        input.focus();
    }
}


/* ---------- GIFT BOX ---------- */

function openGift() {
    const gift = document.querySelector(".big-gift");

    if (gift) {
        gift.classList.add("opened");
    }

    goTo(11);
}


/* ---------- LOVE LETTER ---------- */

function openLetter() {
    const letter =
        document.getElementById("letter") ||
        document.getElementById("letterContent");

    if (letter) {
        letter.style.display = "block";
        letter.classList.toggle("opened");
    }
}


/* ---------- BIRTHDAY CANDLE ---------- */

function showBirthday() {
    goTo(12);

    const candleScene = document.getElementById("candleScene");
    const birthdayReveal = document.getElementById("birthdayReveal");

    if (candleScene) candleScene.style.display = "block";
    if (birthdayReveal) birthdayReveal.style.display = "none";

    setTimeout(function() {
        if (candleScene) candleScene.style.display = "none";
        if (birthdayReveal) birthdayReveal.style.display = "block";

        startCelebration();
    }, 7000);
}


/* ---------- HEART CELEBRATION ---------- */

function createHeart() {
    const heart = document.createElement("div");
    const symbols = ["💗", "💕", "❤️", "🌸", "✨", "🎀"];

    heart.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (18 + Math.random() * 25) + "px";
    heart.style.zIndex = "999";
    heart.style.pointerEvents = "none";
    heart.style.animation = "floatUp 4s linear forwards";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 4000);
}

function startCelebration() {
    for (let i = 0; i < 100; i++) {
        setTimeout(createHeart, i * 80);
    }
}


/* ---------- WATCH AGAIN ---------- */

function restartWebsite() {
    quoteIndex = 0;
    magicIndex = 0;

    const password = document.getElementById("secretPassword");
    const message = document.getElementById("passwordMessage");

    if (password) password.value = "";
    if (message) message.textContent = "";

    const birthdayReveal = document.getElementById("birthdayReveal");
    const candleScene = document.getElementById("candleScene");

    if (birthdayReveal) birthdayReveal.style.display = "none";
    if (candleScene) candleScene.style.display = "block";

    goTo(1);
}
