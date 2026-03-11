
// Batasi 3 project awal
const projects = document.querySelectorAll('.projects .project-card');
const seeMoreBtn = document.getElementById('seeMoreBtn');

projects.forEach((card, index) => {
    if (index >= 3) {
        card.classList.add('hidden');
    }
});

let expanded = false;

seeMoreBtn.addEventListener('click', () => {
    projects.forEach((card, index) => {
        if (index >= 3) {
            card.classList.toggle('hidden');
        }
    });

    expanded = !expanded;
    seeMoreBtn.textContent = expanded ? "Sembunyikan" : "Lihat Selengkapnya";
});

// =========================================================
// Batasi 3 project awal LAINNYA
const other_projects = document.querySelectorAll('.other_projects .project-card');
const seeMoreBtn2 = document.getElementById('seeMoreBtn2');

other_projects.forEach((card, index) => {
    if (index >= 3) {
        card.classList.add('hidden');
    }
});

let expanded2 = false;

seeMoreBtn2.addEventListener('click', () => {
    other_projects.forEach((card, index) => {
        if (index >= 3) {
            card.classList.toggle('hidden');
        }
    });

    expanded2 = !expanded2;
    seeMoreBtn2.textContent = expanded2 ? "Sembunyikan" : "Lihat Selengkapnya";
});

// Smooth scroll
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

// batas
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

// klik burger = toggle menu
burger.addEventListener('click', (e) => {
    nav.classList.toggle('active');
    e.stopPropagation(); // mencegah event klik dokumen langsung menutup menu
});

// klik menu = jangan close
nav.addEventListener('click', (e) => {
    e.stopPropagation();
});

// klik di mana saja selain menu/burger = close menu
document.addEventListener('click', () => {
    nav.classList.remove('active');
});

// //////////////////////////////////

document.getElementById("emailForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const senderEmail = document.getElementById("senderEmail").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    const fileInput = document.getElementById("attachment");

    // Validasi ukuran file
    if (fileInput.files.length > 0) {
        const fileSize = fileInput.files[0].size / 1024 / 1024; // MB
        if (fileSize > 25) {
            alert("Ukuran file melebihi 25MB! Silakan upload file lebih kecil.");
            return;
        }
    }

    // Format isi email
    const body = `
Email Pengirim: ${senderEmail}

Pesan:
${message}

(Note: Jika ada file, silakan lampirkan kembali saat Gmail terbuka.)
    `;

    const mailtoLink = `mailto:fajars94911@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
});

