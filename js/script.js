/* ==========================================================================
   Asmaa Jama — Portfolio scripts
   ========================================================================== */

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ---------- Project data (used by the case-study modal) ---------- */
const projects = {
    nexus: {
        kicker: 'Computer Networks · CS2091',
        meta: 'Team project with Basma Elfaki, Walae Darif and Nafisa Mahmudulhasan',
        title: 'Nexus Solutions HQ Network',
        summary: 'A multi-zone network for a professional services firm of about 50 users, built in Cisco Packet Tracer. The main requirement was high availability: losing one link must never cut off the server room.',
        image: 'images/nexus-topology.png',
        caption: 'The full topology in Cisco Packet Tracer',
        points: [
            'Hybrid star-mesh topology: a partial-mesh core of three Cisco 1841 routers over serial links, with each department in a star around its own switch',
            'RIPv2 dynamic routing, chosen over RIPv1 because it supports the variable subnet masks used on the core links and the /24 LANs',
            'If the link between Router 1 and Router 0 fails, traffic reroutes through Router 2 automatically',
            'Four zones on Cisco 2960 switches: Admin, Reception, Second Floor and Server Room',
            'Server room with a web server (192.168.1.2), DHCP server (192.168.1.3) and DNS server (192.168.1.4)',
            'Wireless access points for laptops and a Cisco 7960 IP phone for VoIP on the second floor',
            'Verified with ping tests across the backbone, DNS and web access to cisco.com, and DHCP address assignment'
        ],
        tags: ['Cisco Packet Tracer', 'Cisco 1841', 'Cisco 2960', 'RIPv2', 'DHCP', 'DNS', 'HTTP', 'VoIP'],
        url: 'https://github.com/asmaajama/cn-project'
    },
    postfix: {
        kicker: 'Data Structures & Algorithms · CS2011',
        title: 'Postfix Expression Evaluator',
        summary: 'A C++ console program that reads a postfix (Reverse Polish) expression such as 5 1 2 + 4 * + 3 - and evaluates it in O(n) time, using a stack and a queue I implemented myself.',
        points: [
            'ArrayStack class built on a fixed array, with push, pop, top and size',
            'Circular ArrayQueue class that wraps around its array with modulo arithmetic',
            'Input is split into tokens and queued, then evaluated one token at a time with the stack',
            'Supports +, -, *, / and ^, including negative numbers',
            'Clear error messages for invalid tokens, division by zero, insufficient operands, leftover operands and overflow'
        ],
        tags: ['C++', 'Stack', 'Circular queue', 'Exception handling', 'O(n)'],
        url: 'https://github.com/asmaajama/postfix-expression-evaluator'
    },
    recipe: {
        kicker: 'Full-Stack Web',
        title: 'Recipe Haven',
        summary: 'A recipe-sharing web app built with PHP and MySQL and run locally on XAMPP. Visitors can browse recipes; signed-in users can post their own and keep a list of favorites.',
        points: [
            'Registration and login with hashed passwords (password_hash and password_verify) and PHP sessions',
            'Create, view, edit and delete recipes, with photo uploads',
            'User and admin roles: only a recipe\'s author or an admin can edit or delete it',
            'Favorites stored in a MySQL schema of users, recipes and favorites, linked by foreign keys with cascading deletes',
            'JavaScript validation on the recipe form before it is submitted'
        ],
        tags: ['PHP', 'MySQL', 'JavaScript', 'HTML/CSS', 'XAMPP'],
        url: 'https://github.com/asmaajama/recipe_app'
    },
    bank: {
        kicker: 'C++ & Systems',
        title: 'Bank Account Management System',
        summary: 'A menu-driven C++ console app for managing simple bank accounts, with all data kept in a text file between runs.',
        points: [
            'Five operations: create account, deposit, withdraw, view account and check balance',
            'Account numbers assigned automatically, starting from 1000',
            'Rejects zero or negative amounts and withdrawals larger than the balance',
            'Loads accounts from accounts.txt at start-up and saves after every change'
        ],
        tags: ['C++', 'File I/O', 'MinGW-w64'],
        url: 'https://github.com/asmaajama/bank-account-management-cpp'
    }
};

/* ---------- Theme ---------- */
const themeBtn = $('#theme-toggle');
const themeIcon = $('#theme-icon');

function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    const dark = theme === 'dark';
    themeIcon.className = dark ? 'fa-regular fa-sun' : 'fa-regular fa-moon';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#12100E' : '#FAF7F2');
}

applyTheme(root.getAttribute('data-theme') || 'light');

themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ---------- Navbar: scrolled state + progress bar ---------- */
const navbar = $('#navbar');
const progress = $('#scroll-progress');

function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 30);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const menuBtn = $('#menu-toggle');
const navMenu = $('#nav-menu');

function setMenu(open) {
    navMenu.classList.toggle('open', open);
    navbar.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menuBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
$$('.nav-link').forEach((link) => link.addEventListener('click', () => setMenu(false)));
window.addEventListener('resize', () => { if (window.innerWidth > 900) setMenu(false); });

/* ---------- Active nav link (scrollspy) ---------- */
const navLinks = $$('.nav-link');
const sections = [...navLinks].map((l) => $(l.getAttribute('href'))).filter(Boolean);

const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id));
    });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach((s) => spy.observe(s));

/* ---------- Scroll reveal ---------- */
const revealEls = $$('.reveal');

if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            reveal.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el) => {
        // Stagger siblings that share a parent
        const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
        el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 80}ms`;
        reveal.observe(el);
    });
} else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Project modal ---------- */
const modal = $('#project-modal');
let lastFocused = null;

function openModal(key) {
    const p = projects[key];
    if (!p) return;

    $('#modal-kicker').textContent = p.kicker;
    $('#modal-title').textContent = p.title;
    $('#modal-summary').textContent = p.summary;
    $('#modal-meta').textContent = p.meta || '';
    $('#modal-meta').hidden = !p.meta;
    $('#modal-subhead').textContent = p.meta ? 'What we built' : 'What I built';

    const fig = $('#modal-figure');
    if (p.image) {
        $('#modal-img').src = p.image;
        $('#modal-img').alt = p.caption;
        $('#modal-caption').textContent = p.caption;
        fig.hidden = false;
    } else {
        fig.hidden = true;
    }

    const points = $('#modal-points');
    points.replaceChildren(...p.points.map((t) => Object.assign(document.createElement('li'), { textContent: t })));

    const tags = $('#modal-tags');
    tags.replaceChildren(...p.tags.map((t) => Object.assign(document.createElement('li'), { textContent: t })));

    $('#modal-link').href = p.url;

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('no-scroll');
    modal.querySelector('.modal-close').focus();
}

function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('no-scroll');
    if (lastFocused) lastFocused.focus();
}

$$('[data-project]').forEach((btn) => btn.addEventListener('click', () => openModal(btn.dataset.project)));
modal.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', closeModal));

document.addEventListener('keydown', (e) => {
    if (modal.hidden) {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) setMenu(false);
        return;
    }
    if (e.key === 'Escape') closeModal();

    // Keep keyboard focus inside the modal
    if (e.key === 'Tab') {
        const focusable = modal.querySelectorAll('button, a[href]');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
});

/* ---------- Copy email ---------- */
const toast = $('#toast');
let toastTimer;

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

$('#copy-email').addEventListener('click', async (e) => {
    const email = e.currentTarget.dataset.email;
    try {
        await navigator.clipboard.writeText(email);
        showToast('Email copied to clipboard');
    } catch {
        showToast(email);
    }
});

/* ---------- Footer year ---------- */
$('#year').textContent = new Date().getFullYear();
