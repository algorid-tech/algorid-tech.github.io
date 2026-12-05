// Static demo helpers: replaces the Bootstrap/Odoo JavaScript the snapshot needs.
(function () {
    "use strict";

    // FAQ accordion (data-bs-toggle="collapse").
    document.querySelectorAll('[data-bs-toggle="collapse"]').forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            var target = document.querySelector(button.getAttribute("data-bs-target") || button.getAttribute("href"));
            if (!target) {
                return;
            }
            var open = !target.classList.contains("show");
            var parentSelector = target.getAttribute("data-bs-parent");
            if (open && parentSelector) {
                document.querySelectorAll(parentSelector + " .collapse.show").forEach(function (other) {
                    if (other !== target) {
                        other.classList.remove("show");
                        document.querySelectorAll('[data-bs-target="#' + other.id + '"]').forEach(function (b) {
                            b.classList.add("collapsed");
                            b.setAttribute("aria-expanded", "false");
                        });
                    }
                });
            }
            target.classList.toggle("show", open);
            button.classList.toggle("collapsed", !open);
            button.setAttribute("aria-expanded", String(open));
        });
    });

    // Mobile menu (data-bs-toggle="offcanvas").
    var backdrop = null;
    function closeOffcanvas(panel) {
        panel.classList.remove("show");
        panel.setAttribute("aria-hidden", "true");
        if (backdrop) {
            backdrop.remove();
            backdrop = null;
        }
        document.body.style.overflow = "";
    }
    function openOffcanvas(panel) {
        panel.classList.add("show");
        panel.removeAttribute("aria-hidden");
        backdrop = document.createElement("div");
        backdrop.className = "offcanvas-backdrop fade show";
        backdrop.addEventListener("click", function () {
            closeOffcanvas(panel);
        });
        document.body.appendChild(backdrop);
        document.body.style.overflow = "hidden";
    }
    document.querySelectorAll('[data-bs-toggle="offcanvas"]').forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();
            var panel = document.querySelector(button.getAttribute("data-bs-target"));
            if (panel) {
                panel.classList.contains("show") ? closeOffcanvas(panel) : openOffcanvas(panel);
            }
        });
    });
    document.querySelectorAll('.offcanvas [data-bs-dismiss="offcanvas"]').forEach(function (button) {
        button.addEventListener("click", function () {
            closeOffcanvas(button.closest(".offcanvas"));
        });
    });
    document.addEventListener("keydown", function (event) {
        var panel = document.querySelector(".offcanvas.show");
        if (event.key === "Escape" && panel) {
            closeOffcanvas(panel);
        }
    });

    // Shop sort menu (data-bs-toggle="dropdown").
    function closeDropdowns(except) {
        document.querySelectorAll(".dropdown-menu.show").forEach(function (menu) {
            if (menu !== except) {
                menu.classList.remove("show");
                var toggle = menu.parentElement.querySelector('[data-bs-toggle="dropdown"]');
                if (toggle) {
                    toggle.setAttribute("aria-expanded", "false");
                }
            }
        });
    }
    document.querySelectorAll('[data-bs-toggle="dropdown"]').forEach(function (toggle) {
        toggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();
            var menu = toggle.parentElement.querySelector(".dropdown-menu");
            if (!menu) {
                return;
            }
            closeDropdowns(menu);
            var open = menu.classList.toggle("show");
            menu.style.cssText = open ? "position: absolute; inset: 100% 0 auto auto; margin-top: .25rem;" : "";
            toggle.setAttribute("aria-expanded", String(open));
        });
    });
    document.addEventListener("click", function () {
        closeDropdowns(null);
    });
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeDropdowns(null);
        }
    });

    // Demo links lead nowhere: keep the page from jumping to the top.
    document.querySelectorAll('a[href="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            event.preventDefault();
        });
    });
    // Search forms submit to Odoo routes that do not exist here.
    document.querySelectorAll("form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
        });
    });

    // Dayleaf day sheet: print today's date, as theme_dayleaf/static/src/js/day_sheet.js does.
    document.querySelectorAll(".o_dayleaf_date").forEach(function (el) {
        var now = new Date();
        var lang = document.documentElement.lang || undefined;
        var format = function (options) {
            try {
                return new Intl.DateTimeFormat(lang, options).format(now);
            } catch (e) {
                return new Intl.DateTimeFormat(undefined, options).format(now);
            }
        };
        var pad = function (n) {
            return String(n).padStart(2, "0");
        };
        var set = function (selector, text) {
            var node = el.querySelector(selector);
            if (node) {
                node.textContent = text;
            }
        };
        set(".o_dayleaf_weekday", format({ weekday: "long" }));
        set(".o_dayleaf_numeral", String(now.getDate()));
        set(".o_dayleaf_month", format({ month: "long", year: "numeric" }));
        el.setAttribute("datetime", now.getFullYear() + "-" + pad(now.getMonth() + 1) + "-" + pad(now.getDate()));
    });
})();
