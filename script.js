// =========================
// NAVBAR ACTIVE LINK
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute("id");

        if (sectionId && window.scrollY >= sectionTop) {
            current = sectionId;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (current && link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
updateActiveLink();


// =========================
// MOBILE MENU
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");

if (menuBtn && navMenu) {
    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("show");

        menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", event => {
        if (
            navMenu.classList.contains("show") &&
            !navMenu.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {
            navMenu.classList.remove("show");
            menuBtn.setAttribute("aria-expanded", "false");
        }
    });
}


// =========================
// SCROLL TO TOP
// =========================

const scrollBtn = document.querySelector(".scroll-top");

function updateScrollButton() {
    if (!scrollBtn) return;

    if (window.scrollY > 400) {
        scrollBtn.style.opacity = "1";
        scrollBtn.style.pointerEvents = "auto";
    } else {
        scrollBtn.style.opacity = "0";
        scrollBtn.style.pointerEvents = "none";
    }
}

window.addEventListener("scroll", updateScrollButton);
updateScrollButton();

if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// =========================
// TYPING EFFECT
// =========================

const typingElement = document.querySelector(".typing-text");

if (typingElement) {
    const words = [
        "Full Stack Developer",
        "Laravel Developer",
        "AI Explorer",
        "Web Designer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            typingElement.textContent =
                currentWord.substring(0, charIndex);

            charIndex++;

            if (charIndex > currentWord.length) {
                deleting = true;
                setTimeout(typeEffect, 1200);
                return;
            }
        } else {
            typingElement.textContent =
                currentWord.substring(0, charIndex);

            charIndex--;

            if (charIndex < 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        setTimeout(typeEffect, deleting ? 60 : 100);
    }

    typeEffect();
}


// =========================
// REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(
    ".card, .skill-card, .project-card, .certificate-card, .timeline-card, .workshop-card, .contact-card, .stat-card"
);

function reveal() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", reveal);
window.addEventListener("resize", reveal);
reveal();


// =========================
// PARALLAX PROFILE
// =========================

const profile = document.querySelector(".profile-card");

if (profile && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("mousemove", event => {
        const x = (window.innerWidth / 2 - event.clientX) / 35;
        const y = (window.innerHeight / 2 - event.clientY) / 35;

        profile.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    document.addEventListener("mouseleave", () => {
        profile.style.transform =
            "rotateY(0deg) rotateX(0deg)";
    });
}


// =========================
// BUTTON HOVER EFFECT
// =========================

document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("mouseenter", () => {
        button.style.transform = "translateY(-5px) scale(1.03)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "translateY(0) scale(1)";
    });
});


// =========================
// CONTACT FORM - EMAILJS
// =========================

const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const status = document.getElementById("form-status");

if (form && submitBtn && status) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (typeof emailjs === "undefined") {
            status.textContent =
                "Email service is unavailable. Please try again later.";
            status.style.color = "#ff6b6b";
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            Sending...
        `;

        status.textContent = "";

        emailjs.sendForm(
            "service_2xhc4o8",
            "template_d4sag1c",
            form
        )
        .then(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `
                <i class="fas fa-paper-plane"></i>
                Send Message
            `;

            status.textContent =
                "Thank you! Your message has been sent successfully.";
            status.style.color = "#4ade80";

            form.reset();
        })
        .catch(error => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `
                <i class="fas fa-paper-plane"></i>
                Send Message
            `;

            status.textContent =
                "Failed to send message. Please try again.";
            status.style.color = "#ff6b6b";

            console.error("EmailJS Error:", error);
        });
    });
}


// =========================
// PROJECT CATEGORY FILTERS
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length && projectCards.length) {
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter || "all";

            filterButtons.forEach(filterButton => {
                const isActive = filterButton === button;

                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            projectCards.forEach(card => {
                const cardCategory = card.dataset.category || "";
                const shouldShow =
                    selectedFilter === "all" ||
                    cardCategory === selectedFilter;

                card.hidden = !shouldShow;
            });
        });
    });

    const activeFilter =
        document.querySelector('.filter-btn[data-filter="all"]') ||
        filterButtons[0];

    if (activeFilter) {
        activeFilter.classList.add("active");
        activeFilter.setAttribute("aria-pressed", "true");
    }
}


// =========================
// PROJECT DETAILS MODAL
// =========================

const projectModal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalRole = document.getElementById("modal-role");
const modalDescription = document.getElementById("modal-description");
const modalTech = document.getElementById("modal-tech");
const modalHighlights = document.getElementById("modal-highlights");

const modalCloseBtn = projectModal
    ? projectModal.querySelector(".modal-close")
    : null;


function fillModalList(container, values) {
    if (!container) return;

    container.replaceChildren();

    values.forEach(value => {
        const item = document.createElement("li");
        item.textContent = value.trim();

        if (item.textContent) {
            container.appendChild(item);
        }
    });
}


function fillModalTags(container, values) {
    if (!container) return;

    container.replaceChildren();

    values.forEach(value => {
        const tag = document.createElement("span");
        tag.textContent = value.trim();

        if (tag.textContent) {
            container.appendChild(tag);
        }
    });
}


function openProjectModal(button) {
    if (
        !projectModal ||
        !modalTitle ||
        !modalRole ||
        !modalDescription ||
        !modalTech ||
        !modalHighlights
    ) {
        return;
    }

    const title = button.dataset.title || "Project Details";
    const role = button.dataset.role || "";
    const description = button.dataset.description || "";

    const technologies = (button.dataset.technologies || "")
        .split(",")
        .map(item => item.trim())
        .filter(Boolean);

    const highlights = (button.dataset.highlights || "")
        .split("|")
        .map(item => item.trim())
        .filter(Boolean);

    modalTitle.textContent = title;
    modalRole.textContent = role;
    modalRole.hidden = !role;
    modalDescription.textContent = description;

    fillModalTags(modalTech, technologies);
    fillModalList(modalHighlights, highlights);

    projectModal.classList.add("show");
    projectModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    if (modalCloseBtn) {
        modalCloseBtn.focus();
    }
}


function closeProjectModal() {
    if (!projectModal) return;

    projectModal.classList.remove("show");
    projectModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");
}


document.querySelectorAll(".project-details-btn").forEach(button => {
    button.addEventListener("click", () => {
        openProjectModal(button);
    });
});


if (projectModal) {
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    projectModal.addEventListener("click", event => {
        if (event.target === projectModal) {
            closeProjectModal();
        }
    });

    projectModal.setAttribute("aria-hidden", "true");
}


document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        projectModal?.classList.contains("show")
    ) {
        closeProjectModal();
    }
});


// =========================
// PROJECT CARD 3D EFFECT
// =========================

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("mousemove", event => {
            if (projectModal?.classList.contains("show")) return;

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const rotateY = (x - rect.width / 2) / 35;
            const rotateX = (rect.height / 2 - y) / 35;

            card.style.transform =
                `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}


// =========================
// LOADING ANIMATION
// =========================

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});


// =========================
// CURSOR GLOW
// =========================

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow) {
    document.addEventListener("mousemove", event => {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
    });
}


// =========================
// CONSOLE MESSAGE
// =========================

console.log(
    "%cWelcome to Muskan's Portfolio 🚀",
    "color:#8b5cf6;font-size:22px;font-weight:bold;"
);

console.log(
    "%cFull Stack Developer | Laravel | AI Explorer",
    "color:#38bdf8;font-size:16px;"
);


// =========================
// SKILLS PROGRESS BAR ANIMATION
// =========================

const skillsSection = document.querySelector("#skills");

if (skillsSection) {
    const skillBars = skillsSection.querySelectorAll(
        ".skill-progress-bar div"
    );

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.width = bar.dataset.width;
                    }, index * 60);
                });

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    skillObserver.observe(skillsSection);
}