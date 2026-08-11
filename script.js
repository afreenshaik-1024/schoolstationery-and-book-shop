
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn && navMenu) {

    menuBtn.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-menu a");

    navLinks.forEach(link => {

        const href = link.getAttribute("href");

        if (!href) return;

        const linkPage = href.split("/").pop();

        link.classList.remove("active");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });
    const homeBtn = document.querySelector(".dropbtn");

    if (
        homeBtn &&
        (currentPage === "index.html" ||
         currentPage === "home2.html")
    ) {
        homeBtn.classList.add("active");
    }

});

const themeBtn = document.getElementById("themeBtn");

if (themeBtn) {

    const themeIcon = themeBtn.querySelector("i");

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark-mode");

        if (themeIcon) {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        }

    } else {

        document.body.classList.remove("dark-mode");

        if (themeIcon) {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        }
    }
    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            if (themeIcon) {
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
            }

            localStorage.setItem("theme", "dark");

        } else {

            if (themeIcon) {
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
            }

            localStorage.setItem("theme", "light");
        }
    });
}


const rtlBtn = document.getElementById("rtlBtn");

if (rtlBtn) {

    if (localStorage.getItem("direction") === "rtl") {

        document.documentElement.dir = "rtl";

        rtlBtn.innerText = "LTR";

    } else {

        document.documentElement.dir = "ltr";

        rtlBtn.innerText = "RTL";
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

const dropdown = document.querySelector(".dropdown");
const dropBtn = document.querySelector(".dropbtn");

if (dropdown && dropBtn) {

    dropBtn.addEventListener("click", (e) => {

        // Mobile only
        if (window.innerWidth <= 768) {

            e.preventDefault();

            dropdown.classList.toggle("active");
        }
    });
}

const navLinks = document.querySelectorAll(".nav-menu > a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768 && navMenu) {

            navMenu.classList.remove("active");

            if (menuBtn) {

                const icon = menuBtn.querySelector("i");

                if (icon) {
                    icon.classList.remove("fa-xmark");
                    icon.classList.add("fa-bars");
                }
            }
        }
    });
});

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
const hero = document.querySelector(".pricing-hero");

if (hero) {

    window.addEventListener("scroll", () => {

        hero.style.backgroundPositionY =
            window.pageYOffset * 0.4 + "px";

    });

}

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