/* ==========================================
   main.js
   РодничОК
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       PRELOADER
    ========================================== */

    const preloader = document.querySelector(".preloader");

    if (preloader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                preloader.style.opacity = "0";
                preloader.style.visibility = "hidden";
            }, 600);
        });
    }

    /* ==========================================
       BURGER MENU
    ========================================== */

    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav");

    if (burger && nav) {

        burger.addEventListener("click", () => {
            burger.classList.toggle("active");
            nav.classList.toggle("active");
            document.body.style.overflow =
                nav.classList.contains("active") ? "hidden" : "";
        });

        // Закрыть при клике на ссылку
        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                burger.classList.remove("active");
                nav.classList.remove("active");
                document.body.style.overflow = "";
            });
        });

        // Закрыть при клике вне меню
        document.addEventListener("click", (e) => {
            if (
                nav.classList.contains("active") &&
                !nav.contains(e.target) &&
                !burger.contains(e.target)
            ) {
                burger.classList.remove("active");
                nav.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }

    /* ==========================================
       SCROLL HEADER
    ========================================== */

    const header = document.querySelector(".header");

    if (header) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                header.style.boxShadow = "0 5px 25px rgba(0,0,0,.08)";
                header.style.background = "rgba(255,255,255,.98)";
            } else {
                header.style.boxShadow = "0 1px 15px rgba(0,0,0,.05)";
                header.style.background = "rgba(255,255,255,.95)";
            }
        });
    }

    /* ==========================================
       REVEAL ANIMATION
    ========================================== */

    const revealItems = document.querySelectorAll(
        "section, .about-card, .direction-card, .review-card, .advantage-card"
    );

    revealItems.forEach(item => item.classList.add("reveal"));

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                }
            });
        },
        { threshold: 0.12 }
    );

    revealItems.forEach(item => observer.observe(item));

    /* ==========================================
       SMOOTH SCROLL
    ========================================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", e => {
            const targetId = link.getAttribute("href");
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    });

    /* ==========================================
       FORM VALIDATION
    ========================================== */

    document.querySelectorAll("form").forEach(form => {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const checkbox = form.querySelector('input[type="checkbox"]');
            if (checkbox && !checkbox.checked) {
                alert("Необходимо согласиться на обработку персональных данных.");
                return;
            }

            const name = form.querySelector('input[type="text"]');
            const phone = form.querySelector('input[type="tel"]');

            if (name && name.value.trim() === "") {
                alert("Введите имя.");
                name.focus();
                return;
            }

            if (phone && phone.value.trim() === "") {
                alert("Введите телефон.");
                phone.focus();
                return;
            }

            alert("Спасибо! Ваша заявка успешно отправлена.");
            form.reset();
        });
    });

    /* ==========================================
       PHONE MASK
    ========================================== */

    document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener("input", function (event) {
            let value = event.target.value.replace(/\D/g, "");
            let result = "+7 ";

            if (value.length > 1) result += "(" + value.substring(1, 4);
            if (value.length >= 5) result += ") " + value.substring(4, 7);
            if (value.length >= 8) result += "-" + value.substring(7, 9);
            if (value.length >= 10) result += "-" + value.substring(9, 11);

            event.target.value = result;
        });
    });

    /* ==========================================
       COUNTER ANIMATION
    ========================================== */

    document.querySelectorAll(".counter").forEach(counter => {
        counter.innerText = "0";

        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;
            const increment = target / 80;

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };

        new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    entry.target.__counterObserver.unobserve(counter);
                }
            });
        }).observe(counter);
    });

    /* ==========================================
       BACK TO TOP BUTTON
    ========================================== */

    const topButton = document.createElement("button");
    topButton.classList.add("back-to-top");
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Наверх");
    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        topButton.classList.toggle("show", window.scrollY > 500);
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* ==========================================
       WHATSAPP BUTTON
    ========================================== */

    const whatsapp = document.createElement("a");
    whatsapp.href = "https://wa.me/79601660774";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.classList.add("whatsapp-btn");
    whatsapp.innerHTML = "💬";
    whatsapp.setAttribute("aria-label", "Написать в WhatsApp");
    document.body.appendChild(whatsapp);

    /* ==========================================
       PAGE LOADED
    ========================================== */

    console.log("РодничОК успешно загружен");

});
