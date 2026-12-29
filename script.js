
// ===================================
// MOBILE NAVIGATION
// ===================================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU WHEN CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        formStatus.style.color = "red";

        return;

    }


    formStatus.textContent =
        "Your form is valid! Connect a backend to send your message.";

    formStatus.style.color = "green";

    contactForm.reset();

});


// ===================================
// SKILL PROGRESS ANIMATION
// ===================================

const progressBars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver(function (entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const width = entry.target.getAttribute("data-width");

            entry.target.style.width = width;

            skillObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.5
});


progressBars.forEach(bar => {

    skillObserver.observe(bar);

});


// ===================================
// SCROLL REVEAL ANIMATION
// ===================================

const revealElements = document.querySelectorAll(
    ".section-title, .about-container, " +
    ".education-card, .skill-card, " +
    ".service-card, .project-card, " +
    ".course-card, .contact-container"
);

revealElements.forEach(element => {

    element.classList.add("reveal");

});


const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


revealElements.forEach(element => {

    revealObserver.observe(element);

});
