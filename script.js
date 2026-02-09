const quotes = [
    "Believe in yourself.",
    "Dream big and dare to fail.",
    "Success is not final, failure is not fatal.",
    "Do something today that your future self will thank you for.",
    "Stay positive, work hard, make it happen.",
    "Be yourself; everyone else is already taken.",
    "You only live once, but if you do it right, once is enough." ,
    "Small things make perfection, but perfection is no small thing." ,
    "No problem can be solved from the same level of consciousness that created it.",
    "It always seems impossible until it's done." ,
    "A bird doesn't sing because it has an answer, it sings because it has a song." ,
    "The time is always right to do what is right.",
    "Everything is completely accidental and random." ,
    "Forgiveness is choosing to be happy."
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
