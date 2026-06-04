// =========================
// TYPING EFFECT
// =========================

const words = [
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "Node.js Developer",
    "ASP.NET Developer",
    "Python Developer",
    "Database Designer"
];

let i = 0;
let j = 0;
let isDeleting = false;

const typing = document.querySelector(".typing");

function type(){
    let current = words[i];

    if(!isDeleting){
        typing.textContent = current.substring(0, j++);
    }else{
        typing.textContent = current.substring(0, j--);
    }

    let speed = isDeleting ? 70 : 120;

    if(!isDeleting && j === current.length){
        isDeleting = true;
        speed = 1500;
    }

    if(isDeleting && j === 0){
        isDeleting = false;
        i++;

        if(i === words.length){
            i = 0;
        }
    }

    setTimeout(type, speed);
}

type();


// =========================
// DARK / LIGHT MODE
// =========================

const btn = document.getElementById("themeBtn");

btn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    btn.textContent =
        document.body.classList.contains("light")
        ? "☀️"
        : "🌙";
});


// =========================
// SCROLL REVEAL ANIMATION
// =========================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        let top = sec.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            sec.classList.add("show");
        }
    });
});


// =========================
// SKILL BAR ANIMATION
// =========================

window.addEventListener("scroll", () => {
    document.querySelectorAll(".bar span").forEach(bar => {
        bar.style.width = bar.getAttribute("data-width");
    });
});


// =========================
// SMOOTH SCROLL
// =========================

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
        e.preventDefault();

        document.querySelector(a.getAttribute("href"))
        .scrollIntoView({behavior:"smooth"});
    });
});