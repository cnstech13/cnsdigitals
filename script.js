document.addEventListener("DOMContentLoaded", () => {

    /* ================================
       MOBILE MENU
    ================================= */

    const menuBtn = document.getElementById("menuBtn");
    const navbar = document.getElementById("navbar");

    if (menuBtn && navbar) {

        menuBtn.addEventListener("click", () => {

            navbar.classList.toggle("active");

            const icon = menuBtn.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-bars");
                icon.classList.toggle("fa-xmark");
            }

        });


        // Close menu when a navigation link is clicked

        const navLinks = navbar.querySelectorAll(".nav-link");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                navbar.classList.remove("active");

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }

            });

        });

    }


    /* ================================
       HEADER SCROLL EFFECT
    ================================= */

    const header = document.getElementById("header");

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 30) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    handleHeaderScroll();

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });


    /* ================================
       FOOTER YEAR
    ================================= */

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ================================
       SCROLL REVEAL ANIMATION
    ================================= */

    document.body.classList.add("js-ready");


    const animationStyle = document.createElement("style");

    animationStyle.textContent = `

        .js-ready .intro-card,
        .js-ready .service-card,
        .js-ready .project-card,
        .js-ready .about-preview-content,
        .js-ready .about-preview-image,
        .js-ready .education-card,
        .js-ready .purpose-box,
        .js-ready .cta-content {

            opacity: 0;
            transform: translateY(25px);

            transition:
                opacity 0.7s ease,
                transform 0.7s ease;

        }


        .js-ready .revealed {

            opacity: 1;

            transform: translateY(0);

        }

    `;

    document.head.appendChild(animationStyle);


    const revealItems = document.querySelectorAll(
        ".intro-card, " +
        ".service-card, " +
        ".project-card, " +
        ".about-preview-content, " +
        ".about-preview-image, " +
        ".education-card, " +
        ".purpose-box, " +
        ".cta-content"
    );


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


        revealItems.forEach((item, index) => {

            // Small stagger effect for cards

            if (
                item.classList.contains("intro-card") ||
                item.classList.contains("service-card") ||
                item.classList.contains("project-card") ||
                item.classList.contains("education-card")
            ) {

                item.style.transitionDelay =
                    `${(index % 4) * 0.08}s`;

            }

            observer.observe(item);

        });

    } else {

        // Fallback for older browsers

        revealItems.forEach(item => {

            item.classList.add("revealed");

        });

    }


    /* ================================
       SMOOTH INTERNAL LINKS
    ================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


});