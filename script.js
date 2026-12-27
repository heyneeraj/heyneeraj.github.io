/**
 * Neeraj Rajeev — Security Researcher Bio-Link Hub
 * Edit PROFILE_DATA below to customize your profile, tags, socials, and links.
 */
const PROFILE_DATA = {
    name: "Neeraj Rajeev",
    initials: "NR",
    handle: "@neerajrajeev · Kerala, India",
    status: "SEC_OPS // AVAILABLE",
    // Set avatarUrl to an image path (e.g. "avatar.png") or leave "" for NR monogram
    avatarUrl: "avatar.png",
    bioHtml: "Security Researcher · Ethical Hacker · Penetration Tester",

    tags: [
        { label: "Offensive Security", icon: "fa-solid fa-crosshairs" },
        { label: "Web App VAPT", icon: "fa-solid fa-shield-halved" },
        { label: "CTF & Labs", icon: "fa-solid fa-flag" },
        { label: "Recon Tooling", icon: "fa-solid fa-terminal" }
    ],

    socials: [
        { label: "Portfolio", icon: "fa-solid fa-globe", url: "https://neerajrajeev.in" },
        { label: "GitHub", icon: "fa-brands fa-github", url: "https://github.com/heyneeraj" },
        { label: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "https://www.linkedin.com/in/neerajrajeev" },
        { label: "X / Twitter", icon: "fa-brands fa-x-twitter", url: "https://x.com/neeraj_solo" },
        { label: "Medium", icon: "fa-brands fa-medium", url: "https://medium.com/@solo.neeraj" },
        { label: "Instagram", icon: "fa-brands fa-instagram", url: "https://www.instagram.com/neerajrajee.v" },
        { label: "Email", icon: "fa-solid fa-envelope", url: "mailto:iam.neerajrajeev@gmail.com" }
    ],

    featured: {
        badge: "Featured Portfolio",
        title: "neerajrajeev.in",
        description: "Cybersecurity projects, VAPT background & research",
        icon: "fa-solid fa-globe",
        url: "https://neerajrajeev.in",
        external: true
    },

    links: [
        {
            title: "GitHub (@heyneeraj)",
            subtitle: "Offensive security tools, Bash recon toolkits & CTFs",
            icon: "fa-brands fa-github",
            url: "https://github.com/heyneeraj",
            external: true
        },
        {
            title: "Medium Write-ups (@solo.neeraj)",
            subtitle: "CTF walkthroughs & machine enumeration (e.g. Catalyst)",
            icon: "fa-brands fa-medium",
            url: "https://medium.com/@solo.neeraj",
            external: true
        },
        {
            title: "LinkedIn Profile",
            subtitle: "Connect for VAPT, offensive security & research",
            icon: "fa-brands fa-linkedin",
            url: "https://www.linkedin.com/in/neerajrajeev",
            external: true
        },
        {
            title: "X / Twitter (@neeraj_solo)",
            subtitle: "Security notes, quick updates & community threads",
            icon: "fa-brands fa-x-twitter",
            url: "https://x.com/neeraj_solo",
            external: true
        },
        {
            title: "Instagram (@neerajrajee.v)",
            subtitle: "Behind the scenes, updates & daily life",
            icon: "fa-brands fa-instagram",
            url: "https://www.instagram.com/neerajrajee.v",
            external: true
        },
        {
            title: "Direct Contact",
            subtitle: "iam.neerajrajeev@gmail.com",
            icon: "fa-solid fa-paper-plane",
            url: "mailto:iam.neerajrajeev@gmail.com",
            external: false
        }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    renderProfile();
    initTheme();
    initShareModal();
    initCyberNetwork();
    document.getElementById("currentYear").textContent = new Date().getFullYear();
});

function renderProfile() {
    document.getElementById("profileName").textContent = PROFILE_DATA.name;
    document.getElementById("profileHandle").textContent = PROFILE_DATA.handle;
    document.getElementById("statusText").textContent = PROFILE_DATA.status;
    document.getElementById("profileBio").innerHTML = PROFILE_DATA.bioHtml;

    const avatarContainer = document.getElementById("avatarContainer");
    const avatarInitials = document.getElementById("avatarInitials");
    if (PROFILE_DATA.avatarUrl) {
        const img = document.createElement("img");
        img.src = PROFILE_DATA.avatarUrl;
        img.alt = PROFILE_DATA.name;
        avatarContainer.innerHTML = "";
        avatarContainer.appendChild(img);
    } else {
        avatarInitials.textContent = PROFILE_DATA.initials;
    }

    // Focus tags
    const tagsRow = document.getElementById("tagsRow");
    if (tagsRow && PROFILE_DATA.tags) {
        tagsRow.innerHTML = PROFILE_DATA.tags
            .map((t) => `<span class="tag-chip"><i class="${t.icon}"></i>${t.label}</span>`)
            .join("");
    }

    // Social pills
    const socialRow = document.getElementById("socialRow");
    socialRow.innerHTML = PROFILE_DATA.socials
        .map(
            (item) => `
            <a class="social-pill" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}" title="${item.label}">
                <i class="${item.icon}"></i>
            </a>`
        )
        .join("");

    // Featured card
    const featuredSection = document.getElementById("featuredSection");
    if (PROFILE_DATA.featured) {
        const f = PROFILE_DATA.featured;
        const targetAttr = f.external ? 'target="_blank" rel="noopener noreferrer"' : "";
        featuredSection.innerHTML = `
            <a class="featured-card" href="${f.url}" ${targetAttr}>
                <div class="featured-left">
                    <div class="featured-icon">
                        <i class="${f.icon}"></i>
                    </div>
                    <div class="link-text">
                        <span class="featured-badge">${f.badge}</span>
                        <div class="featured-title">${f.title}</div>
                        <div class="featured-desc">${f.description}</div>
                    </div>
                </div>
                <i class="fa-solid fa-arrow-right link-arrow"></i>
            </a>`;
    }

    // Link stack
    const linksList = document.getElementById("linksList");
    linksList.innerHTML = PROFILE_DATA.links
        .map((link, index) => {
            const targetAttr = link.external ? 'target="_blank" rel="noopener noreferrer"' : "";
            const delay = (index * 0.05).toFixed(2);
            const idx = String(index + 1).padStart(2, "0");
            return `
                <a class="link-card" href="${link.url}" ${targetAttr} style="animation-delay: ${delay}s">
                    <div class="link-left">
                        <span class="link-index">${idx}</span>
                        <div class="link-icon">
                            <i class="${link.icon}"></i>
                        </div>
                        <div class="link-text">
                            <div class="link-title">${link.title}</div>
                            <div class="link-subtitle">${link.subtitle}</div>
                        </div>
                    </div>
                    <i class="fa-solid fa-chevron-right link-arrow"></i>
                </a>`;
        })
        .join("");
}

function initTheme() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById("themeToggle");

    const savedTheme = localStorage.getItem("neeraj_ui_theme") || "cyber";
    html.setAttribute("data-theme", savedTheme);

    toggleBtn.addEventListener("click", () => {
        const nextTheme = html.getAttribute("data-theme") === "cyber" ? "redteam" : "cyber";
        html.setAttribute("data-theme", nextTheme);
        localStorage.setItem("neeraj_ui_theme", nextTheme);
        showToast(nextTheme === "redteam" ? "Accent: Red Team Crimson" : "Accent: Emerald Green");
    });
}

function initShareModal() {
    const modal = document.getElementById("shareModal");
    const shareBtn = document.getElementById("shareBtn");
    const closeModalBtn = document.getElementById("closeModalBtn");
    const shareUrlInput = document.getElementById("shareUrlInput");
    const copyUrlBtn = document.getElementById("copyUrlBtn");

    const currentUrl = window.location.href;
    shareUrlInput.value = currentUrl;

    const encodedUrl = encodeURIComponent(currentUrl);
    const encodedText = encodeURIComponent("Check out Neeraj Rajeev's security links:");

    document.getElementById("shareWhatsapp").href = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
    document.getElementById("shareX").href = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
    document.getElementById("shareLinkedin").href = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

    shareBtn.addEventListener("click", () => {
        modal.hidden = false;
    });

    closeModalBtn.addEventListener("click", () => {
        modal.hidden = true;
    });

    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !modal.hidden) modal.hidden = true;
    });

    copyUrlBtn.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(currentUrl);
            showToast("Link copied to clipboard");
        } catch {
            shareUrlInput.select();
            document.execCommand("copy");
            showToast("Link copied");
        }
    });
}

function initCyberNetwork() {
    const canvas = document.getElementById("cyberCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let nodes = [];
    const maxDist = 145;
    const mouse = { x: null, y: null, radius: 170 };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    });

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const count = Math.min(65, Math.max(28, Math.floor((canvas.width * canvas.height) / 22000)));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: Math.random() * 1.5 + 1.0
        }));
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
        const isRed = document.documentElement.getAttribute("data-theme") === "redteam";
        const rgb = isRed ? "225, 29, 72" : "11, 122, 91";

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < nodes.length; i++) {
            const a = nodes[i];
            a.x += a.vx;
            a.y += a.vy;

            if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
            if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

            // Connect nearby nodes
            for (let j = i + 1; j < nodes.length; j++) {
                const b = nodes[j];
                const dist = Math.hypot(a.x - b.x, a.y - b.y);

                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * 0.28;
                    ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }

            // Interactive mouse connection
            if (mouse.x !== null && mouse.y !== null) {
                const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
                if (mDist < mouse.radius) {
                    const alpha = (1 - mDist / mouse.radius) * 0.45;
                    ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(mouse.x, mouse.y);
                    ctx.stroke();
                }
            }

            // Draw clean particle node
            ctx.fillStyle = `rgba(${rgb}, 0.65)`;
            ctx.beginPath();
            ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
            ctx.fill();
        }

        requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
}

let toastTimer;
function showToast(message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMessage").textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}