
// =====================================
// ROHIT VISHWAKARMA PORTFOLIO WEBSITE
// JAVASCRIPT
// =====================================


// 1. WELCOME MESSAGE
window.addEventListener("load", function () {
    console.log("Welcome to Rohit Vishwakarma Portfolio!");
});


// 2. TYPING ANIMATION
const roles = [
    "Data Analyst",
    "Computer Science Student",
    "Web Developer",
    "Technology Enthusiast"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

const roleText = document.querySelector(".home-content h2 span");

function typingEffect() {

    if (!roleText) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    roleText.textContent = currentRole.substring(0, characterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        speed = 1500;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typingEffect, speed);
}

typingEffect();


// 3. NAVBAR ACTIVE LINK
const navLinks = document.querySelectorAll(".navbar ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// 4. SCROLL ANIMATION
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", function () {

    sections.forEach(section => {

        const top = window.scrollY;
        const offset = section.offsetTop - 200;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {

                link.classList.remove("active");

                const target = link.getAttribute("href");

                if (target === "#" + id) {
                    link.classList.add("active");
                }

            });

        }

    });

});


// 5. SCROLL TO TOP BUTTON
const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "45px";
topButton.style.height = "45px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#00abf0";
topButton.style.color = "#081b29";
topButton.style.fontSize = "25px";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 6. SKILL BOX ANIMATION
const skillBoxes = document.querySelectorAll(".skill-box");

skillBoxes.forEach(box => {

    box.addEventListener("mouseenter", function () {
        box.style.transform = "translateY(-8px)";
    });

    box.addEventListener("mouseleave", function () {
        box.style.transform = "translateY(0)";
    });

});


// 7. PROJECT BOX ANIMATION
const projectBoxes = document.querySelectorAll(".project-box");

projectBoxes.forEach(project => {

    project.addEventListener("mouseenter", function () {
        project.style.boxShadow = "0 0 20px #00abf044";
    });

    project.addEventListener("mouseleave", function () {
        project.style.boxShadow = "none";
    });

});


// 8. CONTACT EMAIL FUNCTION
const contactEmail = "yourmail@gmail.com";

const contactLinks = document.querySelectorAll(
    '.contact-content a[href^="mailto:"]'
);

contactLinks.forEach(link => {
    link.href = "mailto:" + contactEmail;
});


// 9. CURRENT YEAR IN FOOTER
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        "Copyright © " +
        new Date().getFullYear() +
        " Rohit Vishwakarma. All Rights Reserved.";
}


// 10. CONSOLE MESSAGE
console.log("Portfolio JavaScript Loaded Successfully!");
console.log("Developed by Rohit Vishwakarma");
