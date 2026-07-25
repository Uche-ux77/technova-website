/* ==========================================
   TechNova Website JavaScript
   ========================================== */

// ==============================
// Sticky Navigation
// ==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ==============================
// Mobile Menu
// ==============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu when a link is clicked
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// ==============================
// FAQ Accordion
// ==============================

const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        document.querySelectorAll(".faq-answer").forEach(item => {
            if (item !== answer) {
                item.style.display = "none";
            }
        });

        answer.style.display =
            answer.style.display === "block"
                ? "none"
                : "block";

    });

});

// ==============================
// Smooth Scroll for Older Browsers
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ==============================
// Contact Form Validation
// ==============================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = form.querySelector('input[type="text"]');
    const email = form.querySelector('input[type="email"]');
    const message = form.querySelector("textarea");

    if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ) {

        alert("Please complete all fields.");

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value)) {

        alert("Please enter a valid email.");

        return;
    }

    alert("Thank you! Your message has been sent.");

    form.reset();

});

// ==============================
// Scroll Reveal Animation
// ==============================

const reveals = document.querySelectorAll(
    ".service-card, .price-card, .testimonial, .about, form"
);

function reveal() {

    const trigger = window.innerHeight * 0.85;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

reveals.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "all .8s ease";

});

window.addEventListener("scroll", reveal);
reveal();

// ==============================
// Active Navigation Highlight
// ==============================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

// ==============================
// Back-to-Top Button
// ==============================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

Object.assign(topButton.style, {
    position: "fixed",
    bottom: "30px",
    right: "30px",
    width: "50px",
    height: "50px",
    border: "none",
    borderRadius: "50%",
    background: "#2563eb",
    color: "#fff",
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
    boxShadow: "0 8px 20px rgba(0,0,0,.25)",
    zIndex: "999"
});

window.addEventListener("scroll", () => {

    topButton.style.display =
        window.scrollY > 400
            ? "block"
            : "none";

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// ==============================
// Testimonial Auto Slider
// ==============================

const testimonials = document.querySelectorAll(".testimonial");

let current = 0;

function rotateTestimonials() {

    testimonials.forEach((card, index) => {

        card.style.display =
            index === current
                ? "block"
                : "none";

    });

    current++;

    if (current >= testimonials.length) {
        current = 0;
    }

}

if (window.innerWidth < 768) {

    rotateTestimonials();

    setInterval(rotateTestimonials, 4000);

}

// ==============================
// Footer Year
// ==============================

const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML =
    `&copy; ${year} TechNova. All Rights Reserved.`;