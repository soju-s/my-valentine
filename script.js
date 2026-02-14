const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const gif = document.getElementById('gif');

// Array of text to show on the "No" button as it gets clicked
const noTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Think again!",
    "Last chance!",
    "Surely not?",
    "You might regret this!",
    "Give it another thought!",
    "Are you absolutely certain?",
    "This could be a mistake!",
    "Have a heart!",
    "Don't be so cold!",
    "Change of heart?",
    "Wouldn't you reconsider?",
    "Is that your final answer?",
    "You're breaking my heart ;(",
];

let noClickCount = 0;
let yesFontSize = 1.2; // Initial font size in rem

noBtn.addEventListener('click', () => {
    noClickCount++;

    // Change text on No button
    if (noClickCount < noTexts.length) {
        noBtn.innerText = noTexts[noClickCount];
    } else {
        noBtn.innerText = noTexts[noTexts.length - 1]; // Keep showing the last message or loop
    }

    // Increase font size of Yes button
    yesFontSize += 0.4;
    yesBtn.style.fontSize = `${yesFontSize}rem`;

    // Optional: make No button smaller or less visible
    // noBtn.style.transform = `scale(${1 - noClickCount * 0.05})`;
});

yesBtn.addEventListener('click', () => {
    // Celebration state
    question.innerText = "Yay! I knew you'd say yes! <3";
    gif.src = "https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"; // Keep same or change to happy gif

    // Hide buttons
    yesBtn.style.display = 'none';
    noBtn.style.display = 'none';

    // Trigger confetti
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });

    // Fire fireworks for 3 seconds
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function () {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});
