
// My work 


const data = [
    {
        id: "a",
        name: "Amarjot Singh",
        cat: "Video Editing",
        skills: "Premiere Pro, After Effects, Reels",
        exp: "Expert",
        years: 4,
        price: 1500,
        rating: 4.9,
        bio: "Engaging short-form videos, explainers and polished edits.",
        pkg: "One edited video up to 60 seconds.",
        img: "images/Amarjot2-Copy(2).jpeg"
    },
    {
        id: "m",
        name: "Prince Kumar",
        cat: "Graphic Design",
        skills: "Photoshop, Illustrator, Branding",
        exp: "Intermediate",
        years: 3,
        price: 1800,
        rating: 4.8,
        bio: "Visual identities, social graphics and promotional materials.",
        pkg: "Three social media designs.",
        img: "images/mine photo.jpeg"
    },
   
    {
        id: "d",
        name: "Bhavya Kabra",
        cat: "Graphic Design",
        skills: "Canva, Photoshop, Thumbnails",
        exp: "Intermediate",
        years: 2,
        price: 700,
        rating: 4.7,
        bio: "Bold thumbnails and posters.",
        pkg: "Two thumbnail concepts.",
        img: "images/Bhavya2.jpeg"
    },
    
    {
        id: "d",
        name: "Vedant Khatwani",
        cat: "Graphic Design",
        skills: "Canva, Photoshop, Thumbnails",
        exp: "Intermediate",
        years: 2,
        price: 700,
        rating: 4.7,
        bio: "Bold thumbnails and posters.",
        pkg: "Two thumbnail concepts.",
        img: "images/Ved.avif"
    },
    {
        id: "aa",
        name: "Dhruv Singh Phogat",
        cat: "Neural Network Specialist",
        skills: "LLM,RAG Pipeline,Unsupervised Learning",
        exp: "Expert",
        years: 10,
        price: 150000,
        rating: 5,
        bio: "Made many mordern neural networks and AI agents",
        pkg: "Construct the required RAG Pipeline",
        img: "images/Dhruv.jpeg"
    },
    {
        id: "abhimanyu",
        name: "Abhimanyu Singh Visen",
        cat: "Programmer",
        skills: "JavaScript, Node.js, REST APIs",
        exp: "Intermediate",
        years: 3,
        price: 2500,
        rating: 4.8,
        bio: "Full-stack web developer building responsive apps and clean API integrations.",
        pkg: "One custom web feature or API integration.",
        img: "images/Abhimanyu.jpeg"
    },
    {
        id: "ankit",
        name: "Ankit Bunkar",
        cat: "Web Design",
        skills: "HTML, CSS, Bootstrap, Figma",
        exp: "Intermediate",
        years: 2,
        price: 1600,
        rating: 4.7,
        bio: "Clean landing pages and mobile-first UI layouts tailored for modern brands.",
        pkg: "Responsive 3-section landing page design.",
        img: "images/Ankit.jpeg"
    },
    {
        id: "Harshit",
        name: "Harshit Mishra",
        cat: "Programmer",
        skills: "React, TypeScript, UI Engineering",
        exp: "Expert",
        years: 4,
        price: 3200,
        rating: 4.9,
        bio: "Interactive frontend dashboards, component libraries and smooth UX flows.",
        pkg: "Custom interactive frontend component suite.",
        img: "images/Harshit2.jpeg"
    },
    {
        id: "kalyan",
        name: "Kalyan Kumar Pedavalli",
        cat: "Writing",
        skills: "Technical Writing, Copywriting, Documentation",
        exp: "Intermediate",
        years: 3,
        price: 1200,
        rating: 4.8,
        bio: "Clear product copy, landing page messaging and structured FAQ documentation.",
        pkg: "Website copy and FAQ pack up to 1,200 words.",
        img: "images/Kalyan.jpeg"
    },
    {
        id: "mohit",
        name: "Mohit Khendwal",
        cat: "Photography",
        skills: "Product Photography, Lightroom, Retouching",
        exp: "Intermediate",
        years: 3,
        price: 2000,
        rating: 4.8,
        bio: "Crisp studio product shots and color-graded editorial visuals.",
        pkg: "Ten edited high-resolution product photos.",
        img: "images/Mohit.jpeg"
    },
    {
        id: "madhupriya",
        name: "Madhupriya CS",
        cat: "Web Design",
        skills: "UI/UX Design, Wireframing, Design Systems",
        exp: "Expert",
        years: 4,
        price: 2800,
        rating: 4.9,
        bio: "User-centered web interfaces, component grids and cohesive visual systems.",
        pkg: "Complete Figma UI kit and 4 page screens.",
        img: "images/Madhupriya.jpeg"
    },
    {
        id: "lalitha",
        name: "Lalitha Priya",
        cat: "Voice Over",
        skills: "Narration, Explainer Voiceover, Audio Mastering",
        exp: "Expert",
        years: 4,
        price: 1400,
        rating: 4.9,
        bio: "Warm, articulate voiceovers for product explainers, reels and brand stories.",
        pkg: "Studio-mastered voiceover up to 2 minutes.",
        img: "images/Lalitha.jpeg"
    }
];

const custom = () => {
    try {
        const list = JSON.parse(localStorage.customProfiles || "[]");
        return Array.isArray(list)
            ? list.map(p =>
                  p && p.image === "images/default-avatar.png"
                      ? { ...p, image: DEFAULT_AVATAR }
                      : p
              )
            : [];
    } catch (_) {
        return [];
    }
};
const all = () => data.concat(custom());
const saved = () => JSON.parse(localStorage.savedProfiles || "[]");
const currentUser = () => JSON.parse(localStorage.demoUser || "null");
const $ = id => document.getElementById(id);
const page = document.body.dataset.page;

const DEFAULT_AVATAR = "images/Default.jpeg";
const DEFAULT_AVATAR_SVG =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
            '<rect width="120" height="120" fill="#dcead7"/>' +
            '<circle cx="60" cy="44" r="22" fill="#89ad82"/>' +
            '<path d="M22 120c2-22 18-36 38-36s36 14 38 36z" fill="#89ad82"/>' +
            "</svg>"
    );

window.handleAvatarError = img => {
    if (!img) return;
    if (!img.dataset.fallbackAttempted) {
        img.dataset.fallbackAttempted = "1";
        img.src = DEFAULT_AVATAR;
    } else {
        img.onerror = null;
        img.src = DEFAULT_AVATAR_SVG;
    }
};

function notify(title, message = "", type = "success") {
    if (typeof window.showToast === "function") {
        window.showToast({ title, message, type });
    }
}

function initThemeToggle() {
    const btn = $("themeToggle");
    if (!btn) return;

    const sunIcon =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="5"/>' +
        '<line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>' +
        '<line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>' +
        '<line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>' +
        '<line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>' +
        "</svg>";

    const moonIcon =
        '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
        "</svg>";

    const applyTheme = theme => {
        document.documentElement.setAttribute("data-theme", theme);
        document.documentElement.setAttribute("data-bs-theme", theme);
        const isDark = theme === "dark";
        btn.innerHTML = `${isDark ? sunIcon : moonIcon}<span>${isDark ? "Light" : "Dark"}</span>`;
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    };

    const stored = localStorage.getItem("theme");
    const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    applyTheme(stored || (systemDark ? "dark" : "light"));

    btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        localStorage.setItem("theme", next);
        applyTheme(next);
    });

    window.matchMedia?.("(prefers-color-scheme: dark)").addEventListener("change", e => {
        if (!localStorage.getItem("theme")) {
            applyTheme(e.matches ? "dark" : "light");
        }
    });
}

// Bhavya work

const UI = {
    cardCol: "col-md-6 col-lg-4",
    btnPrimary: "btn btn-success text-white",
    btnOutline: "btn btn-outline-success",
    btnDanger: "btn btn-outline-danger",
    input: "form-control",
    select: "form-select",
    bannerImg: "img-fluid rounded-4 w-100"
};

// Abhimanyu work

function initLogin() {
    $("app").innerHTML = `
        <div class="hero col-lg-6 mx-auto">
            <h1>Welcome back</h1>
            <p>Sign in to FREELANZO</p>

            <form id="login">
                <input id="u" class="${UI.input} my-3" placeholder="Username" required>
                <input id="pw" type="password" class="${UI.input} my-3" placeholder="Password" required>
                <select id="role" class="${UI.select} my-3">
                    <option>Client</option>
                    <option>Freelancer</option>
                </select>
                <button class="${UI.btnPrimary}">Login</button>
            </form>

            <small>Authentication system is to be added in next version</small>
        </div>
    `;

    $("login").onsubmit = e => {
        e.preventDefault();
        const user = {
            name: $("u").value.trim(),
            role: $("role").value
        };
        localStorage.demoUser = JSON.stringify(user);
        const target = user.role === "Freelancer" ? "join.html" : "explore.html";
        notify("Signed in", `Logged in as ${user.name} (${user.role})`, "success");
        window.queueNextPageToast?.({
            title: "Signed in",
            message: `Welcome, ${user.name} (${user.role}).`,
            type: "success"
        });
        window.setTimeout(() => {
            location.href = target;
        }, 900);
    };
}



// 4. Amarjot Singh


function renderHome() {
    $("app").innerHTML = `
        <section class="hero hero-with-banner">
            <img src="images/hero-banner.jpg" class="hero-banner-img" alt="" aria-hidden="true">
            <div class="hero-content">
                <small>THE CREATIVE WORK MARKETPLACE</small>
                <h1 class="display-4 fw-bold">Great work starts with great people.</h1>
                <p>Discover talented freelancers or turn your skills into opportunities.</p>

                <input id="q" class="${UI.input} my-3" placeholder="What service do you need?">

                <a class="${UI.btnPrimary}" href="explore.html">Explore freelancers</a>
                <a class="${UI.btnOutline}" href="join.html">Join as freelancer</a>
            </div>
        </section>

        <h2 class="mt-5">Popular services</h2>
        <div class="popular-services">
            ${[
                "Video Editing",
                "Graphic Design",
                "Programmer",
                "Voice Over",
                "Web Design",
                "Writing",
                "Photography"
            ].map(x => `
                <a class="service-tag" href="explore.html?category=${encodeURIComponent(x)}">${x}</a>
            `).join("")}
        </div>

        <h2 class="mt-5">Featured freelancers</h2>
        <div class="row">
            ${all().slice(0, 3).map(card).join("")}
        </div>

        <h2 class="mt-5">How it works</h2>
        <p>Search → Compare profiles → View portfolios → Send an enquiry.</p>
    `;

    $("q")?.addEventListener("keydown", e => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        const query = e.target.value.trim();
        location.href = query
            ? `explore.html?q=${encodeURIComponent(query)}`
            : "explore.html";
    });
}



// Ankit's work


function initJoin() {
    $("app").innerHTML = `
        <h1>Create your freelancer profile</h1>
        <p class="muted">Required fields are marked *</p>

        <form id="join" class="row g-3">
            <div class="col-md-6">
                <label>Name *</label>
                <input id="name" class="${UI.input}" required>

                <label class="form-label mt-3">Profile Picture</label>
                <input type="file" id="profileImage" class="${UI.input}" accept="image/*">
            </div>

            <div class="col-md-6">
                <label>Email *</label>
                <input id="email" type="email" class="${UI.input}" required>
            </div>

            <div class="col-md-6">
                <label>Category *</label>
                <select id="category" class="${UI.select}" required>
                    <option value="">Choose</option>
                    ${[
                        "Video Editing",
                        "Graphic Design",
                        "Programmer",
                        "Voice Over",
                        "Web Design",
                        "Writing",
                        "Photography"
                    ].map(x => `<option>${x}</option>`).join("")}
                </select>
            </div>

            <div class="col-md-6">
                <label>Headline *</label>
                <input id="headline" class="${UI.input}" required>
            </div>

            <div class="col-md-6">
                <label>Experience *</label>
                <select id="experience" class="${UI.select}">
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Expert</option>
                </select>
            </div>

            <div class="col-md-6">
                <label>Years</label>
                <input id="years" type="number" min="0" value="1" class="${UI.input}">
            </div>

            <div class="col-md-6">
                <label>Starting price ₹ *</label>
                <input id="price" type="number" min="1" class="${UI.input}" required>
            </div>

            <div class="col-md-6">
                <label>Availability</label>
                <select id="availability" class="${UI.select}">
                    <option>Available</option>
                    <option>Busy</option>
                </select>
            </div>

            <div class="col-12">
                <label>Skills *</label>
                <input id="skills" class="${UI.input}" required placeholder="Comma-separated skills">
            </div>

            <div class="col-12">
                <label>Bio *</label>
                <textarea id="bio" class="${UI.input}" required></textarea>
            </div>

            <div class="col-12">
                <label>Portfolio samples / links</label>
                <textarea id="portfolio" class="${UI.input}"></textarea>
            </div>

            <div class="col-12">
                <label>Package description</label>
                <input id="pkg" class="${UI.input}">
            </div>

            <div class="col-12">
                <button class="${UI.btnPrimary}">Save and preview profile</button>
            </div>
        </form>
    `;

    $("join").onsubmit = e => {
        e.preventDefault();

        const user = currentUser();
        if (!user || user.role !== "Freelancer") {
            notify("Login required", "Please sign in as a Freelancer first.", "warning");
            window.queueNextPageToast?.({
                title: "Freelancer login required",
                message: "Please sign in with the Freelancer role to create a profile.",
                type: "warning"
            });
            window.setTimeout(() => {
                location.href = "login.html";
            }, 1000);
            return;
        }

        const fileInput = $("profileImage");
        const file = fileInput && fileInput.files ? fileInput.files[0] : null;

        function saveProfile(image) {
            let p = {
                id: "u" + Date.now(),
                name: $("name").value,
                cat: $("category").value,
                headline: $("headline").value,
                exp: $("experience").value,
                years: Number($("years").value) || 0,
                price: Number($("price").value),
                rating: 5,
                skills: $("skills").value,
                bio: $("bio").value,
                portfolio: $("portfolio").value,
                pkg: $("pkg").value,
                image: image || DEFAULT_AVATAR
            };

            try {
                localStorage.customProfiles = JSON.stringify(custom().concat(p));
            } catch (err) {
                notify("Storage full", "Browser storage is full. Please choose a smaller image.", "error");
                return;
            }

            notify("Profile created", "Your freelancer profile is now live.", "success");
            window.queueNextPageToast?.({
                title: "Profile created",
                message: `${p.name} has been added to Explore.`,
                type: "success"
            });
            window.setTimeout(() => {
                location.href = "explore.html";
            }, 1000);
        }

        if (file) {
            if (!file.type.startsWith("image/")) {
                notify("Invalid file", "Please select a valid image file.", "error");
                return;
            }
            if (file.size > 1024 * 1024) {
                notify("File too large", "Please select an image smaller than 1 MB.", "error");
                return;
            }

            const reader = new FileReader();
            reader.onload = () => saveProfile(reader.result);
            reader.onerror = () => notify("Read failed", "Could not read the selected image.", "error");
            reader.readAsDataURL(file);
        } else {
            saveProfile("");
        }
    };
}



// 6. Madhupriya's work

function card(p) {
    return `
        <div class="${UI.cardCol}">
            <div class="person">
                <img src="${p.image || p.img || DEFAULT_AVATAR}"
                     class="freelancer-img"
                     alt="${p.name}"
                     onerror="handleAvatarError(this)">

                <h3>${p.name}</h3>
                <p class="muted">${p.cat} · ${p.exp} · ${p.years || 0} years</p>
                <p>${p.bio}</p>
                <p>${p.skills}</p>

                <p>
                    ⭐ ${p.rating}
                    <b class="price">₹${p.price}/project</b>
                </p>

                <a class="${UI.btnPrimary}" href="profile.html?id=${p.id}">View profile</a>
                <button class="${UI.btnOutline}" data-save-id="${p.id}" onclick="save('${p.id}')">
                    ${saved().includes(p.id) ? "Saved ♥" : "Save ♡"}
                </button>
            </div>
        </div>
    `;
}

function renderExplore() {
    $("app").innerHTML = `
        <h1>Find the right freelancer</h1>

        <div class="row g-2 my-4">
            <div class="col-md-4">
                <input id="q" class="${UI.input}" placeholder="Search name, skill or service">
            </div>

            <div class="col-md-3">
                <select id="cat" class="${UI.select}">
                    <option value="">All categories</option>
                    ${[
                        "Video Editing",
                        "Graphic Design",
                        "Voice Over",
                        "Web Design",
                        "Writing",
                        "Programmer",
                        "Photography"
                    ].map(x => `<option>${x}</option>`).join("")}
                </select>
            </div>

            <div class="col-md-2">
                <input id="budget" type="number" class="${UI.input}" placeholder="Max ₹">
            </div>

            <div class="col-md-3">
                <select id="sort" class="${UI.select}">
                    <option value="rec">Recommended</option>
                    <option value="price">Price low to high</option>
                    <option value="rating">Top rated</option>
                </select>
            </div>
        </div>

        <div id="results" class="row"></div>
    `;
}



// 7. Mohit's work


function initSearchAndFilter() {
    const params = new URLSearchParams(location.search);
    $("q").value = params.get("q") || "";
    const catParam = params.get("category") || "";
    if (catParam) $("cat").value = catParam;

    const update = () => {
        let s = $("q").value.toLowerCase();
        let c = $("cat").value;
        let b = Number($("budget").value) || Infinity;

        let a = all().filter(p =>
            (p.name + p.cat + p.skills + p.bio).toLowerCase().includes(s) &&
            (!c || p.cat === c) &&
            p.price <= b
        );

        if ($("sort").value === "price") a.sort((x, y) => x.price - y.price);
        if ($("sort").value === "rating") a.sort((x, y) => y.rating - x.rating);

        $("results").innerHTML =
            a.map(card).join("") || "<p>No matches. Try clearing filters.</p>";
    };

    ["q", "cat", "budget", "sort"].forEach(id => {
        $(id).addEventListener("input", update);
    });

    update();
}



// 8. Lalitha's work


function renderProfile() {
    let p = all().find(
        x => x.id === new URLSearchParams(location.search).get("id")
    ) || all()[0];

    if (!p) {
        $("app").innerHTML = "Profile unavailable";
        return false;
    }

    $("app").innerHTML = `
        <div class="hero">
            <img src="${p.image || p.img || DEFAULT_AVATAR}"
                 class="freelancer-img"
                 alt="${p.name}"
                 onerror="handleAvatarError(this)">

            <h1>${p.name}</h1>
            <h4>${p.headline || p.cat}</h4>
            <p>⭐ ${p.rating} · ${p.exp} · ${p.years || 0} years</p>
            <h3 class="price">₹${p.price} / project</h3>
            <p>${p.bio}</p>
            <p><b>Skills:</b> ${p.skills}</p>
            <p><b>Portfolio:</b> ${p.portfolio || "Sample work description"}</p>
            <p><b>Package:</b> ${p.pkg}</p>

            <button class="${UI.btnOutline}" data-save-id="${p.id}" onclick="save('${p.id}')">
                ${saved().includes(p.id) ? "Saved ♥" : "Save profile"}
            </button>
        </div>
    `;
    return true;
}



// 9. Harshit's work


function save(id) {
    const current = saved();
    const isRemoving = current.includes(id);
    const updated = isRemoving ? current.filter(x => x !== id) : current.concat(id);
    localStorage.savedProfiles = JSON.stringify(updated);

    if (page === "saved") {
        renderSaved();
    } else {
        document.querySelectorAll(`[data-save-id="${id}"]`).forEach(btn => {
            btn.textContent = isRemoving
                ? page === "profile"
                    ? "Save profile"
                    : "Save ♡"
                : "Saved ♥";
        });
    }

    notify(
        isRemoving ? "Removed from saved" : "Profile saved",
        isRemoving
            ? "Freelancer removed from your saved list."
            : "Freelancer added to your saved list.",
        isRemoving ? "info" : "success"
    );
}

function clearSaved() {
    localStorage.removeItem("savedProfiles");
    renderSaved();
    notify("Saved list cleared", "All saved freelancer profiles were removed.", "info");
}

function initEnquiryForm() {
    $("app").insertAdjacentHTML("beforeend", `
        <div class="panel">
            <h2>Send an enquiry</h2>
            <form id="enquiry">
                <input class="${UI.input} my-2" placeholder="Your name" required>
                <input type="email" class="${UI.input} my-2" placeholder="Email" required>
                <textarea class="${UI.input} my-2" placeholder="Project details" required></textarea>
                <button class="${UI.btnPrimary}">Submit enquiry</button>
            </form>
            <p id="msg" class="text-success"></p>
            <small></small>
        </div>
    `);

    $("enquiry")?.addEventListener("submit", e => {
        e.preventDefault();
        $("msg").textContent = "Demo enquiry submitted successfully!";
        notify("Enquiry sent", "Your project enquiry has been submitted.", "success");
        e.target.reset();
    });
}

function renderSaved() {
    let a = all().filter(p => saved().includes(p.id));

    $("app").innerHTML = `
        <h1>Saved freelancers</h1>
        <div class="row">
            ${a.map(card).join("") || "<p>No saved profiles yet. Explore and bookmark freelancers.</p>"}
        </div>

        <h2 class="mt-5">Compare profiles</h2>
        ${a.length ? `
            <div class="table-responsive">
                <table class="table table-bordered">
                    <tr>
                        <th>Detail</th>
                        ${a.map(p => `<th>${p.name}</th>`).join("")}
                    </tr>
                    ${[
                        ["Category", p => p.cat],
                        ["Price", p => "₹" + p.price],
                        ["Rating", p => p.rating],
                        ["Experience", p => p.exp],
                        ["Skills", p => p.skills]
                    ].map(([n, f]) => `
                        <tr>
                            <th>${n}</th>
                            ${a.map(p => `<td>${f(p)}</td>`).join("")}
                        </tr>
                    `).join("")}
                </table>
            </div>
        ` : "Save profiles to compare them."}

        <button class="${UI.btnDanger}" onclick="clearSaved()">
            Clear saved list
        </button>
    `;
}



// Kalyan's work


function initContact() {
    $("app").innerHTML = `
        <h1>How FREELANZO Works</h1>

        <div class="panel">
            <h3>1. Explore Freelancers</h3>
            <p>Browse freelancer profiles across different categories and discover people with the skills you need.</p>

            <h3>2. Compare Profiles</h3>
            <p>Compare freelancers based on their experience, ratings, skills and prices.</p>

            <h3>3. Send an Enquiry</h3>
            <p>Contact a freelancer through the enquiry form to discuss your requirements.</p>

            <h3>4. Showcase Your Skills</h3>
            <p>Freelancers can create profiles, add their skills and experience, and display their services to potential clients.</p>
        </div>

        <div class="panel">
            <h2>Contact us</h2>
            <form id="contact">
                <input class="${UI.input} my-2" placeholder="Name" required>
                <input type="email" class="${UI.input} my-2" placeholder="Email" required>
                <textarea class="${UI.input} my-2" placeholder="Message" required></textarea>
                <button class="${UI.btnPrimary}">Submit enquiry</button>
            </form>
            <p id="contactMsg" class="text-success"></p>
        </div>
    `;

    $("contact").onsubmit = e => {
        e.preventDefault();
        $("contactMsg").textContent = "Thanks! Demo enquiry submitted.";
        notify("Query submitted", "Thanks! Your contact message has been received.", "success");
        e.target.reset();
    };
}

// JavaScript Web Animations API effects

function initAnimations() {
    const prefersReducedMotion =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof Element.prototype.animate !== "function") {
        return;
    }

    const animState = new WeakMap();
    const cancelList = list => list.forEach(a => a.cancel());
    const token = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

    const fadeSlideUp = (el, delay = 0, duration = 480) => {
        if (!el) return;
        el.animate(
            [
                { opacity: 0, transform: "translateY(18px)" },
                { opacity: 1, transform: "none" }
            ],
            { duration, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" }
        );
    };

    const animateColumns = root => {
        if (!root) return;
        root.querySelectorAll('.row > [class*="col-"]').forEach((col, index) => {
            fadeSlideUp(col, Math.min(index, 5) * 55, 450);
        });
    };

    // Initial entrance animations
    document.querySelectorAll(".banner, footer").forEach(el => {
        el.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 600,
            easing: "ease-out",
            fill: "backwards"
        });
    });

    const appEl = $("app");
    fadeSlideUp(appEl, 0, 500);
    if (page !== "profile") {
        appEl?.querySelectorAll(".hero").forEach(hero => fadeSlideUp(hero, 0, 550));
    }
    appEl?.querySelectorAll(".panel").forEach((panel, i) => fadeSlideUp(panel, i * 60, 500));
    animateColumns(appEl);

    // Re-animate newly rendered cards when explore filters update #results
    if (appEl) {
        new MutationObserver(mutations => {
            mutations.forEach(m => {
                m.addedNodes.forEach(node => {
                    if (node.nodeType !== 1) return;
                    if (node.matches?.('[class*="col-"]')) {
                        const siblings = [...(node.parentElement?.children || [])];
                        const idx = Math.max(0, siblings.indexOf(node));
                        fadeSlideUp(node, Math.min(idx, 5) * 45, 420);
                    } else {
                        animateColumns(node);
                    }
                });
            });
        }).observe(appEl, { childList: true, subtree: true });
    }

    // Smooth interruptible hover transition helper
    const bindHover = (selector, getEnter, getLeave, duration = 260) => {
        document.addEventListener("mouseover", e => {
            const el = e.target.closest(selector);
            if (!el || el.contains(e.relatedTarget)) return;
            const prev = animState.get(el) || { hovered: false, anims: [] };
            if (prev.hovered) return;
            const from = getComputedStyle(el);
            const target = getEnter(el, from);
            cancelList(prev.anims);
            const anim = el.animate([target.from, target.to], {
                duration,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "forwards"
            });
            animState.set(el, { hovered: true, anims: [anim] });
        });

        document.addEventListener("mouseout", e => {
            const el = e.target.closest(selector);
            if (!el || el.contains(e.relatedTarget)) return;
            const prev = animState.get(el);
            if (!prev || !prev.hovered) return;
            const from = getComputedStyle(el);
            const target = getLeave(el, from);
            cancelList(prev.anims);
            const anim = el.animate([target.from, target.to], {
                duration,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "none"
            });
            animState.set(el, { hovered: false, anims: [anim] });
        });
    };

    // Floating hover animation for user cards (.person) and profile hero card
    const FLOAT_SELECTOR = '.person, body[data-page="profile"] .hero';
    const animateAvatar = (card, hovered) => {
        const img = card.querySelector(".freelancer-img");
        if (!img) return;
        const prev = animState.get(img) || { anims: [] };
        const cs = getComputedStyle(img);
        const from = {
            transform: cs.transform === "none" ? "scale(1)" : cs.transform,
            borderColor: cs.borderColor,
            boxShadow: cs.boxShadow
        };
        cancelList(prev.anims);
        const to = hovered
            ? {
                  transform: "scale(1.08)",
                  borderColor: token("--g") || "#176b52",
                  boxShadow: "0 6px 16px rgba(23, 107, 82, 0.22)"
              }
            : {
                  transform: "scale(1)",
                  borderColor: token("--avatar-border") || "#e8f5ed",
                  boxShadow: "none"
              };
        const anim = img.animate([from, to], {
            duration: 320,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: hovered ? "forwards" : "none"
        });
        animState.set(img, { anims: [anim] });
    };

    document.addEventListener("mouseover", e => {
        const cardEl = e.target.closest(FLOAT_SELECTOR);
        if (!cardEl || cardEl.contains(e.relatedTarget)) return;
        const prev = animState.get(cardEl) || { hovered: false, anims: [] };
        if (prev.hovered) return;

        const cs = getComputedStyle(cardEl);
        const from = {
            transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
            boxShadow: cs.boxShadow,
            borderColor: cs.borderColor
        };
        cancelList(prev.anims);

        const state = { hovered: true, anims: [] };
        const lift = cardEl.animate(
            [
                from,
                {
                    transform: "translateY(-8px)",
                    boxShadow: token("--shadow-float") || "0 18px 36px rgba(23, 107, 82, 0.14)",
                    borderColor: token("--border-hover") || "#9ecbb4"
                }
            ],
            { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
        state.anims.push(lift);
        animState.set(cardEl, state);
        animateAvatar(cardEl, true);

        lift.finished
            .then(() => {
                if (!state.hovered) return;
                const bob = cardEl.animate(
                    [
                        { transform: "translateY(-8px)" },
                        { transform: "translateY(-14px)" },
                        { transform: "translateY(-8px)" }
                    ],
                    { duration: 2600, iterations: Infinity, easing: "ease-in-out" }
                );
                state.anims.push(bob);
            })
            .catch(() => {});
    });

    document.addEventListener("mouseout", e => {
        const cardEl = e.target.closest(FLOAT_SELECTOR);
        if (!cardEl || cardEl.contains(e.relatedTarget)) return;
        const prev = animState.get(cardEl);
        if (!prev || !prev.hovered) return;

        prev.hovered = false;
        const cs = getComputedStyle(cardEl);
        const from = {
            transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
            boxShadow: cs.boxShadow,
            borderColor: cs.borderColor
        };
        cancelList(prev.anims);

        const reset = cardEl.animate(
            [
                from,
                {
                    transform: "translateY(0px)",
                    boxShadow: "none",
                    borderColor: token("--border") || "#e0e9e2"
                }
            ],
            { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" }
        );
        prev.anims = [reset];
        animateAvatar(cardEl, false);
    });

    // Panels, buttons, tags, brand, and comparison table rows
    bindHover(
        ".panel",
        (_, cs) => ({
            from: {
                transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
                boxShadow: cs.boxShadow,
                borderColor: cs.borderColor
            },
            to: {
                transform: "translateY(-4px)",
                boxShadow: token("--shadow-panel") || "0 8px 24px rgba(23, 34, 31, 0.06)",
                borderColor: token("--panel-border-hover") || "#c8dfd1"
            }
        }),
        (_, cs) => ({
            from: {
                transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
                boxShadow: cs.boxShadow,
                borderColor: cs.borderColor
            },
            to: {
                transform: "translateY(0px)",
                boxShadow: "none",
                borderColor: token("--border") || "#e0e9e2"
            }
        }),
        280
    );

    bindHover(
        ".btn",
        (_, cs) => ({
            from: {
                transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
                boxShadow: cs.boxShadow
            },
            to: {
                transform: "translateY(-2px)",
                boxShadow: "0 6px 14px rgba(23, 107, 82, 0.2)"
            }
        }),
        (_, cs) => ({
            from: {
                transform: cs.transform === "none" ? "translateY(0px)" : cs.transform,
                boxShadow: cs.boxShadow
            },
            to: { transform: "translateY(0px)", boxShadow: "none" }
        }),
        200
    );

    document.addEventListener("mousedown", e => {
        const btn = e.target.closest(".btn");
        if (!btn) return;
        btn.animate(
            [
                { transform: "translateY(-2px) scale(1)" },
                { transform: "translateY(0px) scale(0.97)" },
                { transform: "translateY(-2px) scale(1)" }
            ],
            { duration: 180, easing: "ease-out" }
        );
    });

    bindHover(
        ".tag",
        (_, cs) => ({
            from: { transform: cs.transform === "none" ? "translateY(0px)" : cs.transform },
            to: { transform: "translateY(-2px)" }
        }),
        (_, cs) => ({
            from: { transform: cs.transform === "none" ? "translateY(0px)" : cs.transform },
            to: { transform: "translateY(0px)" }
        }),
        220
    );

    bindHover(
        ".brand",
        (_, cs) => ({
            from: { transform: cs.transform === "none" ? "scale(1)" : cs.transform },
            to: { transform: "scale(1.03)" }
        }),
        (_, cs) => ({
            from: { transform: cs.transform === "none" ? "scale(1)" : cs.transform },
            to: { transform: "scale(1)" }
        }),
        220
    );

    bindHover(
        ".table tbody tr",
        (_, cs) => ({
            from: { backgroundColor: cs.backgroundColor },
            to: { backgroundColor: token("--table-hover") || "rgba(234, 245, 239, 0.55)" }
        }),
        (_, cs) => ({
            from: { backgroundColor: cs.backgroundColor },
            to: { backgroundColor: "transparent" }
        }),
        180
    );

    // Nav link underline animation
    document.querySelectorAll("nav a:not(.brand)").forEach(link => {
        link.style.position = "relative";
        const bar = document.createElement("span");
        bar.setAttribute("aria-hidden", "true");
        Object.assign(bar.style, {
            position: "absolute",
            left: "0",
            bottom: "-4px",
            width: "100%",
            height: "2px",
            backgroundColor: "var(--g)",
            borderRadius: "2px",
            transform: "scaleX(0)",
            transformOrigin: "left",
            pointerEvents: "none"
        });
        link.appendChild(bar);

        let barAnim = null;
        let colorAnim = null;
        link.addEventListener("mouseenter", () => {
            barAnim?.cancel();
            colorAnim?.cancel();
            barAnim = bar.animate(
                [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
                { duration: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
            );
            colorAnim = link.animate(
                [{ color: getComputedStyle(link).color }, { color: token("--g") || "#176b52" }],
                { duration: 220, fill: "forwards" }
            );
        });
        link.addEventListener("mouseleave", () => {
            const curTransform = getComputedStyle(bar).transform;
            const curColor = getComputedStyle(link).color;
            barAnim?.cancel();
            colorAnim?.cancel();
            barAnim = bar.animate(
                [
                    { transform: curTransform === "none" ? "scaleX(1)" : curTransform },
                    { transform: "scaleX(0)" }
                ],
                { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" }
            );
            colorAnim = link.animate([{ color: curColor }, { color: token("--nav-link") || "#33443b" }], {
                duration: 220,
                fill: "none"
            });
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    if (page === "login") initLogin();
    if (page === "home") renderHome();
    if (page === "join") initJoin();
    if (page === "explore") {
        renderExplore();
        initSearchAndFilter();
    }
    if (page === "profile" && renderProfile()) {
        initEnquiryForm();
    }
    if (page === "saved") renderSaved();
    if (page === "contact") initContact();
    initAnimations();
});
