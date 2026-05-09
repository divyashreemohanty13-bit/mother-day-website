function showMessage() {
    confetti({
    particleCount: 300,
    spread: 150,
    origin: { y: 0.6 }
});
    alert("We Love You Mama ❤️");
}
function showLove() {
    alert("Thank you for always loving us Mama ❤️");
}
const text = "Our love for u cannot be described by our words Mama ❤️";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

typeWriter();
