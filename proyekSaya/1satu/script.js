document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".code-wrapper").forEach(wrapper => {

        const rawCode = wrapper.querySelector(".raw-code").textContent;
        const codeBlock = wrapper.querySelector("code");
        const toggleBtn = wrapper.querySelector(".code-toggle-btn");
        const copyBtn = wrapper.querySelector(".copy-btn");
        const pre = wrapper.querySelector(".code-block");

        codeBlock.textContent = rawCode.trim();

        toggleBtn.addEventListener("click", function () {
            pre.classList.toggle("expanded");
            pre.classList.toggle("collapsed");
            toggleBtn.classList.toggle("rotate");
        });

        copyBtn.addEventListener("click", function () {
            navigator.clipboard.writeText(rawCode.trim());
            copyBtn.textContent = "✅";
            setTimeout(() => copyBtn.textContent = "📋", 1500);
        });

    });

});
// ==================================================
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

// Toggle menu burger
burger.addEventListener('click', (e) => {
    nav.classList.toggle('active');
    e.stopPropagation();
});

// Klik menu tidak menutup
nav.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Klik luar menu = close
document.addEventListener('click', () => {
    nav.classList.remove('active');
});

// Smooth scroll ke anchor (jika ada)
const navbarHeight = document.querySelector('.navbar').offsetHeight;
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const targetPosition = target.offsetTop - navbarHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
            nav.classList.remove('active');
        }
    });
});
