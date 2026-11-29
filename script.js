
/* ==========================================
   YASWANTH BEEDA - PREMIUM 3D PORTFOLIO
   JAVASCRIPT INTERACTIONS & ANIMATIONS
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const $ = (selector) => document.querySelector(selector);

    const $$ = (selector) =>
        document.querySelectorAll(selector);

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const desktopPointer = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;


    /* ==========================================
       01. PREMIUM LOADING SCREEN
    ========================================== */

    const loader = $("#loader");

    if (loader && !reducedMotion) {

        loader.hidden = false;

        setTimeout(() => {

            loader.animate(
                [
                    { opacity: 1 },
                    { opacity: 0 }
                ],
                {
                    duration: 400,
                    fill: "forwards"
                }
            );

            setTimeout(() => {
                loader.hidden = true;
            }, 400);

        }, 650);

    }


    /* ==========================================
       02. MOBILE NAVIGATION
    ========================================== */

    const menuToggle = $("#menuToggle");
    const navLinks = $("#navLinks");

    function closeMenu() {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded", "false"
        );

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded", String(isOpen)
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });

    $$("#navLinks a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 900) {
            closeMenu();
        }

    });


    /* ==========================================
       03. AUTOMATIC TYPING ANIMATION
    ========================================== */

    const typingText = $("#typingText");

    const roles = [
        "Java Full Stack Developer",
        "Backend Developer",
        "Spring Boot Developer",
        "REST API Developer",
        "Computer Science Graduate"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeAnimation() {

        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent =
            currentRole.substring(0, charIndex);

        let speed = isDeleting ? 45 : 85;

        if (
            !isDeleting &&
            charIndex === currentRole.length
        ) {

            isDeleting = true;
            speed = 1800;

        } else if (isDeleting && charIndex === 0) {

            isDeleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;

            speed = 300;

        }

        setTimeout(typeAnimation, speed);

    }

    if (typingText && !reducedMotion) {

        typingText.textContent = "";

        setTimeout(typeAnimation, 800);

    }


    /* ==========================================
       04. SCROLL PROGRESS BAR
    ========================================== */

    const scrollProgress = $("#scrollProgress");
    const header = $("#header");
    const backToTop = $("#backToTop");

    const sections = $$("main section[id]");
    const navigationItems = $$("#navLinks a");

    function updateScroll() {

        const scrollTop = window.scrollY;

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

        scrollProgress.style.width =
            Math.min(100, Math.max(0, progress)) + "%";

        header.classList.toggle(
            "scrolled", scrollTop > 50
        );

        backToTop.hidden = scrollTop < 500;

        let currentSection = "home";

        sections.forEach(section => {

            if (
                scrollTop >=
                section.offsetTop - 180
            ) {
                currentSection = section.id;
            }

        });

        navigationItems.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                "#" + currentSection
            );

        });

    }

    let scrollScheduled = false;

    window.addEventListener("scroll", () => {

        if (!scrollScheduled) {

            requestAnimationFrame(() => {

                updateScroll();
                scrollScheduled = false;

            });

            scrollScheduled = true;

        }

    }, { passive: true });

    updateScroll();

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reducedMotion
                ? "instant"
                : "smooth"
        });

    });


    /* ==========================================
       05. SCROLL REVEAL ANIMATIONS
    ========================================== */

    const revealElements = $$(".reveal");

    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        document.body.classList.add("js-ready");

        const revealObserver =
            new IntersectionObserver(entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                });

            }, {
                threshold: 0.08
            });

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }


    /* ==========================================
       06. MOUSE CONTROLLED 3D PROFILE
    ========================================== */

    const profileScene = $("#profileScene");
    const heroVisual = $(".hero-visual");

    if (
        profileScene &&
        heroVisual &&
        desktopPointer &&
        !reducedMotion
    ) {

        heroVisual.addEventListener(
            "mousemove", event => {

                const rect =
                    heroVisual.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                const rotateX =
                    ((y - rect.height / 2) /
                        rect.height) * -24;

                const rotateY =
                    ((x - rect.width / 2) /
                        rect.width) * 24;

                profileScene.style.transform =
                    `rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     scale(1.025)`;

            }
        );

        heroVisual.addEventListener(
            "mouseleave", () => {

                profileScene.style.transform =
                    "rotateX(0deg) rotateY(0deg)";

            }
        );

    }


    /* ==========================================
       07. INTERACTIVE 3D TILT CARDS
    ========================================== */

    if (desktopPointer && !reducedMotion) {

        $$(".tilt-card").forEach(card => {

            card.addEventListener(
                "mousemove", event => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        event.clientX - rect.left;

                    const y =
                        event.clientY - rect.top;

                    const rotateX =
                        ((y - rect.height / 2) /
                            rect.height) * -14;

                    const rotateY =
                        ((x - rect.width / 2) /
                            rect.width) * 14;

                    card.style.transform =
                        `perspective(1000px)
                         rotateX(${rotateX}deg)
                         rotateY(${rotateY}deg)
                         translateY(-5px)`;

                }
            );

            card.addEventListener(
                "mouseleave", () => {

                    card.style.transform = "";

                }
            );

        });

    }


    /* ==========================================
       08. MAGNETIC BUTTON EFFECT
    ========================================== */

    if (desktopPointer && !reducedMotion) {

        $$(".magnetic").forEach(button => {

            button.addEventListener(
                "mousemove", event => {

                    const rect =
                        button.getBoundingClientRect();

                    const x =
                        event.clientX -
                        rect.left -
                        rect.width / 2;

                    const y =
                        event.clientY -
                        rect.top -
                        rect.height / 2;

                    button.style.transform =
                        `translate(
                            ${x * 0.12}px,
                            ${y * 0.18}px
                        )`;

                }
            );

            button.addEventListener(
                "mouseleave", () => {

                    button.style.transform = "";

                }
            );

        });

    }


    /* ==========================================
       09. ANIMATED PARTICLE BACKGROUND
    ========================================== */

    const canvas = $("#particleCanvas");

    if (canvas && !reducedMotion) {

        const ctx = canvas.getContext("2d");

        if (ctx) {

            let particles = [];
            let width;
            let height;
            let animationId = null;

            const mouse = {
                x: null,
                y: null
            };

            function resizeCanvas() {

                width = window.innerWidth;
                height = window.innerHeight;

                const dpr = Math.min(
                    window.devicePixelRatio || 1, 2
                );

                canvas.width = width * dpr;
                canvas.height = height * dpr;

                ctx.setTransform(
                    dpr, 0, 0, dpr, 0, 0
                );

                createParticles();

            }

            class Particle {

                constructor() {

                    this.x = Math.random() * width;
                    this.y = Math.random() * height;

                    this.size =
                        Math.random() * 2 + 0.8;

                    this.speedX =
                        (Math.random() - 0.5) * 0.5;

                    this.speedY =
                        (Math.random() - 0.5) * 0.5;

                    this.opacity =
                        Math.random() * 0.3 + 0.1;

                }

                update() {

                    this.x += this.speedX;
                    this.y += this.speedY;

                    if (this.x > width) this.x = 0;
                    if (this.x < 0) this.x = width;

                    if (this.y > height) this.y = 0;
                    if (this.y < 0) this.y = height;

                    if (mouse.x !== null) {

                        const dx = this.x - mouse.x;
                        const dy = this.y - mouse.y;

                        const distance =
                            Math.hypot(dx, dy);

                        if (
                            distance < 100 &&
                            distance > 0
                        ) {

                            this.x += dx / distance;
                            this.y += dy / distance;

                        }

                    }

                }

                draw() {

                    ctx.beginPath();

                    ctx.arc(
                        this.x,
                        this.y,
                        this.size,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle =
                        `rgba(37, 99, 235,
                        ${this.opacity})`;

                    ctx.fill();

                }

            }

            function createParticles() {

                particles = [];

                const count =
                    width < 600 ? 25 : 65;

                for (let i = 0; i < count; i++) {

                    particles.push(new Particle());

                }

            }

            function connectParticles() {

                for (
                    let a = 0;
                    a < particles.length;
                    a++
                ) {

                    for (
                        let b = a + 1;
                        b < particles.length;
                        b++
                    ) {

                        const dx =
                            particles[a].x -
                            particles[b].x;

                        const dy =
                            particles[a].y -
                            particles[b].y;

                        const distance =
                            Math.hypot(dx, dy);

                        if (distance < 115) {

                            ctx.beginPath();

                            ctx.strokeStyle =
                                `rgba(37,99,235,
                                ${0.12 *
                                (1 - distance / 115)})`;

                            ctx.lineWidth = 0.7;

                            ctx.moveTo(
                                particles[a].x,
                                particles[a].y
                            );

                            ctx.lineTo(
                                particles[b].x,
                                particles[b].y
                            );

                            ctx.stroke();

                        }

                    }

                }

            }

            function animateParticles() {

                ctx.clearRect(0, 0, width, height);

                particles.forEach(particle => {

                    particle.update();
                    particle.draw();

                });

                connectParticles();

                animationId =
                    requestAnimationFrame(
                        animateParticles
                    );

            }

            window.addEventListener(
                "mousemove", event => {

                    mouse.x = event.clientX;
                    mouse.y = event.clientY;

                }, { passive: true }
            );

            document.addEventListener(
                "mouseleave", () => {

                    mouse.x = null;
                    mouse.y = null;

                }
            );

            window.addEventListener(
                "resize", resizeCanvas
            );

            document.addEventListener(
                "visibilitychange", () => {

                    if (document.hidden) {

                        cancelAnimationFrame(animationId);
                        animationId = null;

                    } else if (animationId === null) {

                        animateParticles();

                    }

                }
            );

            resizeCanvas();

            if (!document.hidden) {
                animateParticles();
            }

        }

    }


    /* ==========================================
       10. PROJECT DETAILS BUTTON
    ========================================== */

    const projectButton = $("#projectDetailsButton");
    const projectDetails = $("#projectDetails");

    projectButton.addEventListener("click", () => {

        const isOpening = projectDetails.hidden;

        projectDetails.hidden = !isOpening;

        projectButton.setAttribute(
            "aria-expanded", String(isOpening)
        );

        projectButton.innerHTML = isOpening
            ? `Hide Project Details
               <i class="fa-solid fa-chevron-up"></i>`
            : `View Project Details
               <i class="fa-solid fa-arrow-right"></i>`;

        if (isOpening && !reducedMotion) {

            projectDetails.animate(
                [
                    {
                        opacity: 0,
                        transform: "translateY(15px)"
                    },
                    {
                        opacity: 1,
                        transform: "translateY(0)"
                    }
                ],
                {
                    duration: 400,
                    easing: "ease-out"
                }
            );

        }

    });


    /* ==========================================
       11. CERTIFICATE PREVIEW SYSTEM
    ========================================== */

    const certificateModal = $("#certificateModal");
    const certificateTitle = $("#certificateTitle");
    const certificateImage = $("#certificateImage");
    const certificateMessage = $("#certificateMessage");
    const modalClose = $("#modalClose");

    const certificates = {

        "java-full-stack": {

            title: "Java Full Stack - IIT Bombay",

            image:
                "assets/certificates/java-full-stack.jpg"

        },

        "artificial-intelligence": {

            title:
                "Artificial Intelligence Internship - Assistive Infotech",

            image:
                "assets/certificates/artificial-intelligence.jpg"

        },

        "aws-cloud": {

            title: "AWS Cloud Computing - APSSDC",

            image:
                "assets/certificates/aws-cloud.jpg"

        },

        "palle-training": {

            title:
                "Java Full Stack Training - Palle Technologies",

            image:
                "assets/certificates/palle-training.jpg"

        }

    };

    $$(".certificate-btn").forEach(button => {

        button.addEventListener("click", () => {

            const key = button.dataset.certificate;

            const certificate = certificates[key];

            if (!certificate) return;

            certificateTitle.textContent =
                certificate.title;

            certificateImage.hidden = true;

            certificateMessage.textContent =
                "Loading certificate preview...";

            certificateImage.onload = () => {

                certificateImage.hidden = false;
                certificateMessage.textContent = "";

            };

            certificateImage.onerror = () => {

                certificateImage.hidden = true;

                certificateMessage.textContent =
                    "Certificate preview will be available once the certificate image is added.";

            };

            certificateImage.alt = certificate.title;
            certificateImage.src = certificate.image;

            certificateModal.showModal();

        });

    });

    modalClose.addEventListener("click", () => {

        certificateModal.close();

    });

    certificateModal.addEventListener(
        "click", event => {

            if (event.target === certificateModal) {

                const rect =
                    certificateModal.getBoundingClientRect();

                if (
                    event.clientX < rect.left ||
                    event.clientX > rect.right ||
                    event.clientY < rect.top ||
                    event.clientY > rect.bottom
                ) {
                    certificateModal.close();
                }

            }

        }
    );


    /* ==========================================
       12. AUTOMATIC PROFILE PHOTO LOADING
    ========================================== */

    const profilePlaceholder =
        $("#profilePlaceholder");

    if (profilePlaceholder) {

        const profileImage = new Image();

        profileImage.alt = "Yaswanth Beeda";

        profileImage.onload = () => {

            profilePlaceholder.replaceWith(
                profileImage
            );

        };

        profileImage.onerror = () => {

            // Keep placeholder until photo is added.

        };

        profileImage.src =
            "assets/images/profile.jpg";

    }


    /* ==========================================
       13. CONTACT FORM - NO SERVER REQUIRED
    ========================================== */

    const contactForm = $("#contactForm");
    const formStatus = $("#formStatus");

    contactForm.addEventListener(
        "submit", event => {

            event.preventDefault();

            const name =
                $("#name").value.trim();

            const email =
                $("#email").value.trim();

            const subject =
                $("#subject").value.trim();

            const message =
                $("#message").value.trim();

            if (!name || !email || !subject || !message) {

                formStatus.textContent =
                    "Please complete all fields.";

                return;

            }

            const emailBody =
                `Hello Yaswanth,\n\n${message}` +
                `\n\nRegards,\n${name}` +
                `\nEmail: ${email}`;

            const mailtoLink =
                "mailto:nithinbeeda@gmail.com" +
                "?subject=" +
                encodeURIComponent(subject) +
                "&body=" +
                encodeURIComponent(emailBody);

            formStatus.textContent =
                "Opening your email application. Please send the message from there.";

            window.location.href = mailtoLink;

        }
    );


    /* ==========================================
       14. AUTOMATIC FOOTER YEAR
    ========================================== */

    $("#currentYear").textContent =
        new Date().getFullYear();


    /* ==========================================
       15. PORTFOLIO INITIALIZATION
    ========================================== */

    console.log(
        "%c YASWANTH BEEDA | PORTFOLIO",
        "color: #2563eb; font-size: 22px; font-weight: bold;"
    );

    console.log(
        "%c Java Full Stack Developer",
        "color: #38bdf8; font-size: 14px;"
    );

    console.log(
        "Portfolio initialized successfully."
    );

});
