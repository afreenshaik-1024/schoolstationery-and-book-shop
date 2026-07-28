// =========================
// Mobile Menu
// =========================
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// =========================
// Dark Mode
// =========================
const themeBtn = document.getElementById("themeBtn");
const themeIcon = document.getElementById("themeIcon");

if (themeBtn && themeIcon) {

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeIcon.classList.replace("bi-moon-fill", "bi-sun-fill");
    }

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeIcon.classList.replace("bi-moon-fill", "bi-sun-fill");
            localStorage.setItem("theme", "dark");
        } else {
            themeIcon.classList.replace("bi-sun-fill", "bi-moon-fill");
            localStorage.setItem("theme", "light");
        }

    });
}

// =========================
// RTL
// =========================
const rtlBtn = document.getElementById("rtlBtn");

if (rtlBtn) {

    if (localStorage.getItem("direction") === "rtl") {
        document.documentElement.dir = "rtl";
        rtlBtn.innerText = "LTR";
    }

    rtlBtn.addEventListener("click", () => {

        if (document.documentElement.dir === "rtl") {

            document.documentElement.dir = "ltr";
            rtlBtn.innerText = "RTL";
            localStorage.setItem("direction", "ltr");

        } else {

            document.documentElement.dir = "rtl";
            rtlBtn.innerText = "LTR";
            localStorage.setItem("direction", "rtl");

        }

    });

}

// =========================
// FAQ
// =========================
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question = item.querySelector(".faq-question");

    if (question) {

        question.addEventListener("click", () => {

            faqItems.forEach(faq => {

                if (faq !== item) {
                    faq.classList.remove("active");
                }

            });

            item.classList.toggle("active");

        });

    }

});

// =========================
// Testimonial Slider
// =========================
const container = document.querySelector(".testimonial-container");
const cards = document.querySelectorAll(".testimonial-card");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

if (container && next && prev && cards.length > 0) {

    let index = 0;

    function slideTestimonials() {

        container.style.transition = ".5s ease";
        container.style.transform = `translateX(-${index * 100}%)`;

    }

    next.addEventListener("click", () => {

        index = (index + 1) % cards.length;
        slideTestimonials();

    });

    prev.addEventListener("click", () => {

        index = (index - 1 + cards.length) % cards.length;
        slideTestimonials();

    });

}

// =========================
// Auto Scroll Testimonials
// =========================
const wrapper = document.querySelector(".testimonial-wrapper");

if (wrapper) {

    let scrollAmount = 0;

    setInterval(() => {

        if (scrollAmount >= wrapper.scrollWidth - wrapper.clientWidth) {
            scrollAmount = 0;
        } else {
            scrollAmount += 375;
        }

        wrapper.scrollTo({
            left: scrollAmount,
            behavior: "smooth"
        });

    }, 3000);

}

// =========================
// Counter
// =========================
const counters = document.querySelectorAll(".counter");

if (counters.length > 0) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const counter = entry.target;
                const target = +counter.dataset.target;
                let count = 0;

                const update = () => {

                    const increment = target / 150;

                    if (count < target) {

                        count += increment;
                        counter.innerText = Math.ceil(count);
                        requestAnimationFrame(update);

                    } else {

                        counter.innerText = target;

                    }

                };

                update();
                observer.unobserve(counter);

            }

        });

    });

    counters.forEach(counter => observer.observe(counter));

}

// =========================
// Choose Cards
// =========================
const chooseCards = document.querySelectorAll(".choose-card");

if (chooseCards.length > 0) {

    const chooseObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: .2
    });

    chooseCards.forEach(card => chooseObserver.observe(card));

}

// =========================
// Value Cards
// =========================
const valueCards = document.querySelectorAll(".value-card");

if (valueCards.length > 0) {

    const valueObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {
        threshold: .2
    });

    valueCards.forEach(card => {

        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = ".6s ease";

        valueObserver.observe(card);

    });

}

// =========================
// CTA Animation
// =========================
const cta = document.querySelector(".cta");

if (cta) {

    const ctaObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    }, {
        threshold: .3
    });

    ctaObserver.observe(cta);

}

// =========================
// Pricing Hero Parallax
// =========================
const hero = document.querySelector(".pricing-hero");

if (hero) {

    window.addEventListener("scroll", () => {

        hero.style.backgroundPositionY =
            window.pageYOffset * 0.4 + "px";

    });

}
// =========================
// Book FAQ
// =========================

const bookFaqItems = document.querySelectorAll(".book-faq-item");

if (bookFaqItems.length > 0) {

    bookFaqItems.forEach(item => {

        const question = item.querySelector(".book-faq-question");

        question.addEventListener("click", () => {

            bookFaqItems.forEach(faq => {

                if (faq !== item) {
                    faq.classList.remove("active");
                    faq.querySelector(".book-faq-question span").textContent = "+";
                }

            });

            item.classList.toggle("active");

            const icon = item.querySelector(".book-faq-question span");

            if (item.classList.contains("active")) {
                icon.textContent = "−";
            } else {
                icon.textContent = "+";
            }

        });

    });

}