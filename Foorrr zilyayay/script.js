// ================= LOADING =================

window.onload = () => {
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
        document.getElementById("app").style.display = "block";
    }, 1800);
};

// ================= PAGE NAVIGATION =================

const pages = document.querySelectorAll(".page");
let currentPage = 0;

function showPage(index) {
    pages.forEach(page => page.classList.remove("active"));
    pages[index].classList.add("active");
    currentPage = index;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.getElementById("startBtn").onclick = () => {
    showPage(1);
};

document.querySelectorAll(".nextBtn").forEach(btn => {
    btn.onclick = () => {
        if (currentPage < pages.length - 1) {
            showPage(currentPage + 1);
        }
    };
});

document.querySelectorAll(".backBtn").forEach(btn => {
    btn.onclick = () => {
        if (currentPage > 0) {
            showPage(currentPage - 1);
        }
    };
});

document.getElementById("restartBtn").onclick = () => {
    showPage(0);
};

// ================= 10 REASONS =================

const reasons = [
    "Yu always know how to make me smile. ❤️",
    "Yu're the prettiest girl in my eyes. 🌸",
    "Talking to yu is my favorite part of every day.",
    "Yu make even ordinary days feel special.",
    "Yu make me laugh like nobody else. 😭❤️",
    "Yu're always on my mind.",
    "Yu're my favorite notification. 📱",
    "I love every memory we make together.",
    "Yu make me want to be a better boyfriend.",
    "I'd choose yu over and over again. Forever. ❤️"
];

let reasonIndex = 0;

const heart = document.getElementById("heartButton");
const reasonText = document.getElementById("reasonText");

heart.onclick = () => {

    if (reasonIndex < reasons.length) {

        reasonText.innerHTML = reasons[reasonIndex];

        heart.animate([
            { transform: "scale(1)" },
            { transform: "scale(1.15)" },
            { transform: "scale(1)" }
        ], {
            duration: 250
        });

        reasonIndex++;

    } else {

        reasonText.innerHTML =
        "Those are only 10 reasons... I'd need forever to tell yu the rest. ❤️";

    }

};

// ================= TIMERS =================

// Change these if needed

const confessionDate = new Date("2026-01-11T00:00:00");

const officialDate = new Date("2026-06-12T00:00:00");

function updateTimer(startDate, elementId) {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(diff / (1000 * 60 * 60) % 24);

    const mins = Math.floor(diff / (1000 * 60) % 60);

    const secs = Math.floor(diff / 1000 % 60);

    document.getElementById(elementId).innerHTML =
    `${days} Days<br>${hours} Hours<br>${mins} Minutes<br>${secs} Seconds ❤️`;

}

setInterval(() => {

    updateTimer(confessionDate, "confessionTimer");

    updateTimer(officialDate, "relationshipTimer");

}, 1000);

updateTimer(confessionDate, "confessionTimer");
updateTimer(officialDate, "relationshipTimer");