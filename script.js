document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // MOBILE MENU
    // =========================

    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            // Меняем иконку меню
            menuToggle.innerHTML = isOpen
                ? `
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M18 6 6 18M6 6l12 12"/>
                    </svg>
                `
                : `
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 7h16M4 12h16M4 17h16"/>
                    </svg>
                `;
        });

        // Закрываем меню после нажатия на ссылку
        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = `
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 7h16M4 12h16M4 17h16"/>
                    </svg>
                `;
            });
        });

        // Закрываем меню при нажатии вне него
        document.addEventListener("click", event => {
            if (
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                nav.classList.remove("open");
                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.innerHTML = `
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 7h16M4 12h16M4 17h16"/>
                    </svg>
                `;
            }
        });
    }


    // =========================
    // SERVICE TABS
    // =========================

    const tabs = document.querySelectorAll(".service-tab");
    const serviceItems = document.querySelectorAll(".service-item");

    function closeAllServices() {
        serviceItems.forEach(item => {
            item.classList.remove("open");

            const trigger = item.querySelector(".service-trigger");
            const description = item.querySelector(".service-description");

            if (trigger) {
                trigger.setAttribute("aria-expanded", "false");
            }

            if (description) {
                description.hidden = true;
            }
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {

            const category = tab.dataset.category;

            // Переключаем активную вкладку
            tabs.forEach(button => {
                button.classList.remove("active");
                button.setAttribute("aria-selected", "false");
            });

            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            // Закрываем раскрытые услуги
            closeAllServices();

            // Показываем нужную категорию
            serviceItems.forEach(item => {
                const itemCategory = item.dataset.category;

                item.hidden = itemCategory !== category;
            });
        });
    });


    // =========================
    // SERVICE ACCORDION
    // =========================

    serviceItems.forEach(item => {

        const trigger = item.querySelector(".service-trigger");
        const description = item.querySelector(".service-description");

        if (!trigger || !description) return;

        trigger.addEventListener("click", () => {

            const isOpen = item.classList.contains("open");

            // Закрываем остальные услуги
            closeAllServices();

            // Если услуга была закрыта — открываем
            if (!isOpen) {
                item.classList.add("open");

                trigger.setAttribute("aria-expanded", "true");
                description.hidden = false;
            }
        });
    });


    // =========================
    // BOOKING BUTTONS
    // =========================

    const bookingButtons = document.querySelectorAll(
        ".service-book, .header-action, .hero-buttons .btn-primary"
    );

    const phone = "77769241974";

    bookingButtons.forEach(button => {
        button.addEventListener("click", event => {

            // Если кнопка уже ведёт на WhatsApp,
            // браузер сам обработает ссылку.
            const href = button.getAttribute("href");

            if (href && href.includes("wa.me")) return;

            // Если это кнопка записи без ссылки
            if (!href || href.startsWith("#")) {

                event.preventDefault();

                const serviceItem = button.closest(".service-item");
                const serviceName = serviceItem
                    ? serviceItem.querySelector(".service-name")?.textContent.trim()
                    : "";

                const message = serviceName
                    ? `Здравствуйте! Хочу записаться на услугу: ${serviceName}.`
                    : "Здравствуйте! Хочу записаться в барбершоп GRIZZLY.";

                const whatsappURL =
                    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

                window.open(whatsappURL, "_blank", "noopener,noreferrer");
            }
        });
    });


    // =========================
    // CURRENT YEAR
    // =========================

    const yearElement = document.querySelector(".current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // =========================
    // SMOOTH SCROLL
    // =========================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });


    // =========================
    // INITIAL STATE
    // =========================

    // Первая вкладка активна по умолчанию
    const activeTab = document.querySelector(".service-tab.active");

    if (activeTab) {
        const category = activeTab.dataset.category;

        serviceItems.forEach(item => {
            item.hidden = item.dataset.category !== category;
        });
    }

    // Все описания изначально закрыты
    closeAllServices();

});
