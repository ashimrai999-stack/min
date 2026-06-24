// 1. RUNTIME INITIAL STARTUP PROGRESS SYSTEM
window.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('route-loader');
    const progressFill = document.querySelector('.loader-progress');
    
    if (!loader) {
        // Triggers the skill level counter bars only on the experience page
        initializeSkillsObserver();
        return;
    }
    
    let bootProgress = 0;
    const bootInterval = setInterval(() => {
        if (bootProgress >= 100) {
            clearInterval(bootInterval);
            loader.classList.add('dismissed');
            setTimeout(() => { loader.style.display = 'none'; }, 500);
        } else {
            bootProgress += 5;
            progressFill.style.width = `${bootProgress}%`;
        }
    }, 25);
});

 

// 2. HERO SLIDE COMPONENT 6-SECOND TIMELINE LOOPS
const rotationalScenes = [
    {
        left: `<div class="emoji-badge"></div><h1 class="hero-title accent-text">Web Designer</h1>`,
        right: `<div class="intro-card"><span class="card-subtitle">— Introduction</span><h2>Informatics Students Who Focus On Web Design And Development</h2><p>I have a deep interest in web development and design, which motivates me to continuously improve my skills. Committed to lifelong learning.</p></div>`
    },
    {
        left: `<div class="emoji-badge"></div><h1 class="hero-title accent-text">Graphic Designer</h1>`,
        right: `<div class="intro-card"><span class="card-subtitle">— Introduction</span><h2>Informatics Students Who Focus On Web Design And Development</h2><p>I have a deep interest in web development and design, which motivates me to continuously improve my skills. Committed to lifelong learning.</p></div>`
    },
    {
        left: `<div class="emoji-badge"></div><h1 class="hero-title accent-text">UI/UX Designer</h1>`,
        right: `<div class="intro-card"><span class="card-subtitle">— Introduction</span><h2>Informatics Students Who Focus On Web Design And Development</h2><p>I have a deep interest in web development and design, which motivates me to continuously improve my skills. Committed to lifelong learning.</p></div>`
    },
    {
       left: `
            <div class="intro-card">
                <span id="type-subtitle" class="card-subtitle" style="color: var(--brand-blue); font-weight:800; min-height: 20px;"></span>
                
                <h1 id="type-title" class="hero-title" style="font-size:1.2rem; margin-bottom:15px; letter-spacing:-0.1px; min-height: 40px;"></h1>
                
                <h3 id="type-heading" style="font-size:1.3rem; font-weight:600; margin-bottom:15px; min-height: 25px;"></h3>
                <p id="type-paragraph" style="color:var(--text-muted); font-size:0.95rem; line-height:1.65; min-height: 60px;"></p>
                <button id="type-button" class="action-btn" style="opacity: 0; transition: opacity 0.5s ease;" onclick="executePageNavigation()">View Experience &rarr;</button>
            </div>`,
        right: ``
    }
];

let sceneIndex = 0;
let sceneTimer = setInterval(rotateHeroContent, 2000); // 3 scenes * 2s = 6 seconds total

function rotateHeroContent() {
    const leftCol = document.getElementById('hero-dynamic-left');
    const rightCol = document.getElementById('hero-dynamic-right');
    if (!leftCol || !rightCol) return;

    const nextIndex = (sceneIndex + 1) % rotationalScenes.length;
    const nextScene = rotationalScenes[nextIndex];
    const changeRight = (rotationalScenes[sceneIndex].right.replace(/\s+/g, '') !== nextScene.right.replace(/\s+/g, ''));

    leftCol.classList.add('hidden-fade');
    if (changeRight) rightCol.classList.add('hidden-fade');

    setTimeout(() => {
        sceneIndex = nextIndex;
        leftCol.innerHTML = nextScene.left;
        if (changeRight) rightCol.innerHTML = nextScene.right;

        leftCol.classList.remove('hidden-fade');
        rightCol.classList.remove('hidden-fade');


        
        if (sceneIndex === 3) 
            clearInterval(sceneTimer);
        setTimeout(startFullTypewriter, 400);
    }, 350);
}

// 3. EXECUTE NEXT.JS STYLE PAGE CROSS OVER TRANSITION
function executePageNavigation() {
    const loader = document.getElementById('route-loader');
    const progressFill = document.querySelector('.loader-progress');
    
    loader.style.display = 'flex';
    loader.classList.remove('dismissed');
    progressFill.style.width = '0%';

    let navProgress = 0;
    const navInterval = setInterval(() => {
        if (navProgress >= 100) {
            clearInterval(navInterval);
            // Seamlessly open the new experience hub page
            window.location.href = 'experience.html';
        } else {
            navProgress += 10;
            progressFill.style.width = `${navProgress}%`;
        }
    }, 30);
}

// 4. METRIC INTERSECTION SKILLS LOOPS
function initializeSkillsObserver() {
    const skills = document.querySelectorAll('.skill-pill');
    if(skills.length === 0) return;
    
    const countUp = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const pill = entry.target;
                const targetValue = parseInt(pill.getAttribute('data-target'));
                const counterDisplay = pill.querySelector('.pct-counter');
                let count = 0;

                const counterPulse = setInterval(() => {
                    if (count >= targetValue) {
                        clearInterval(counterPulse);
                    } else {
                        count++;
                        counterDisplay.innerText = `${count}%`;
                    }
                }, 10);
                observer.unobserve(pill);
            }
        });
    };

    const scrollObserver = new IntersectionObserver(countUp, { threshold: 0.15 });
    skills.forEach(pill => scrollObserver.observe(pill));
}

// 5. NAVBAR SCROLL JUMP LOCATIONS (FOR INDEX.HTML INTERNAL LINKS)
function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if(target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

// 6. POPUP LIGHTBOX DESCRIPTION DATA Blueprints
const structuralRepository = {
    proj1: { title: "Cinematic Portfolio Website", desc: "An immersive showcase constructed with highly stylized components.", tech: "Vanilla Logic, HTML5 Elements, Media Track Layers" },
    proj2: { title: "LayarKlik Catalog", desc: "A media filtering dashboard platform tracking items across custom grids.", tech: "CSS Core Variables, UI Card Engine" }
};

function toggleModal(id) {
    const modal = document.getElementById('info-modal');
    const displayTarget = document.getElementById('modal-render-target');
    if (!id) { modal.style.display = 'none'; return; }

    const item = structuralRepository[id];
    if (item) {
        displayTarget.innerHTML = `
            <h2 style="font-size: 1.8rem; font-weight:800; color:#fff; margin-bottom:15px;">${item.title}</h2>
            <p style="color: var(--text-muted); line-height:1.6; font-size:0.95rem; margin-bottom:20px;">${item.desc}</p>
            <p style="font-size: 0.85rem; color: var(--brand-blue); font-weight:700;">Engine 
            : ${item.tech}</p>
        `;
        modal.style.display = 'flex';
    }
}
// MULTI-LINE SEQUENTIAL TYPING ENGINE
function startFullTypewriter() {
    const lines = [
        { id: "type-subtitle", text: "WELCOME" },
        { id: "type-title", text: "HELLO, IT'S ME ASHIM RAI" },
        { id: "type-heading", text: "A BCA student focusing on frontend development..." },
        { id: "type-paragraph", text: "Learning never stops, and neither do I. Every project is a new opportunity to grow and create." }
    ];

    let currentLineIndex = 0;

    function typeLine() {
        if (currentLineIndex >= lines.length) {
            // Once all text lines are completely typed, fade in the navigation button
            const btn = document.getElementById("type-button");
            if (btn) btn.style.opacity = "1";
            return;
        }

        const currentLine = lines[currentLineIndex];
        const element = document.getElementById(currentLine.id);
        let characterIndex = 0;

        if (!element) {
            currentLineIndex++;
            typeLine();
            return;
        }

        function typeCharacter() {
            if (characterIndex < currentLine.text.length) {
                element.innerHTML += currentLine.text.charAt(characterIndex);
                characterIndex++;
                // Typing speed per character (40ms looks natural for large blocks of text)
                setTimeout(typeCharacter, 35); 
            } else {
                // Current line is finished, move to the next HTML tag layout element
                currentLineIndex++;
                setTimeout(typeLine, 250); // Small pause before beginning to type the next line
            }
        }

        typeCharacter();
    }

    typeLine();
}
// UNIVERSAL LIGHT/DARK MODE TOGGLE LAYER
document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeIcon = themeToggleBtn?.querySelector(".theme-icon");

    // Apply saved setting on initial load
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-mode");
        if (themeIcon) themeIcon.textContent = "🌙";
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");
            
            if (document.body.classList.contains("light-mode")) {
                localStorage.setItem("theme", "light");
                if (themeIcon) themeIcon.textContent = "☀️";
            } else {
                localStorage.setItem("theme", "dark");
                if (themeIcon) themeIcon.textContent = "🌙";
            }
        });
    }
});


/* --- ABOUT US: HUD DASHBOARD SKILLS ANIMATION --- */
document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector("#about-us");
    const skillFills = document.querySelectorAll("#about-us .fill");

    if (aboutSection && skillFills.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // When the dashboard comes into view
                if (entry.isIntersecting) {
                    skillFills.forEach(fill => {
                        const targetWidth = fill.getAttribute("data-val");
                        fill.style.width = targetWidth;
                    });
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.25 // Triggers when 25% of the section is visible
        });

        observer.observe(aboutSection);
    }
});
/* --- PREMIUM CLIENT REVIEWS SLIDER SYSTEM --- */
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".review-hud-card");
    const dots = document.querySelectorAll(".slider-dots .dot");
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");
    const progressTrack = document.querySelector(".track-progress");
    
    if (cards.length === 0) return;

    let currentIndex = 0;
    let autoCycleTimer;

    function updateSlider(index) {
        // Handle bounding limits
        if (index >= cards.length) currentIndex = 0;
        else if (index < 0) currentIndex = cards.length - 1;
        else currentIndex = index;

        // Sync active states across elements
        cards.forEach((card, idx) => {
            card.classList.toggle("active", idx === currentIndex);
        });

        dots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx === currentIndex);
        });

        // Calculate and apply fill width to the slider progress indicator line
        const progressPercent = ((currentIndex + 1) / cards.length) * 100;
        if (progressTrack) {
            progressTrack.style.width = `${progressPercent}%`;
        }
    }

    function startAutoCycle() {
        clearInterval(autoCycleTimer);
        autoCycleTimer = setInterval(() => {
            updateSlider(currentIndex + 1);
        }, 7000); // Transitions to the next review every 7 seconds
    }

    // Interactive button controls
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            updateSlider(currentIndex + 1);
            startAutoCycle(); // Resets timer on user input
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            updateSlider(currentIndex - 1);
            startAutoCycle();
        });
    }

    // Dots pagination anchors
    dots.forEach((dot, idx) => {
        dot.addEventListener("click", () => {
            updateSlider(idx);
            startAutoCycle();
        });
    });

    // Initialize systems
    updateSlider(currentIndex);
    startAutoCycle();
});
/* --- HUD CONTACT MATRIX DISPATCH ANIMATION --- */
function handleFormDispatch(formElement) {
    const submitBtn = formElement.querySelector(".hud-submit-btn span");
    const originalText = submitBtn.innerText;
    
    // Simulate digital handshake processing system
    submitBtn.innerText = "ENCRYPTING DATA ROUTE...";
    
    setTimeout(() => {
        alert("Transmission Dispatched! Your connection packet has successfully integrated with my grid.");
        submitBtn.innerText = originalText;
        formElement.reset();
    }, 1200);
}
/* --- HUD CONTACT MATRIX DISPATCH TO WHATSAPP --- */
function handleFormDispatch(formElement) {
    const submitBtn = formElement.querySelector(".hud-submit-btn span");
    const originalText = submitBtn.innerText;
    
    // 1. Target your actual phone number with country code (e.g., 977 for Nepal)
    // CRITICAL: No spaces, dashes, or "+" symbols. Just digits.
    const whatsappNumber = "9779815002299"; 

    // 2. Extract values from the HUD input elements
    const name = document.getElementById("form-name").value.trim();
    const email = document.getElementById("form-email").value.trim();
    const message = document.getElementById("form-message").value.trim();

    // 3. Visual feedback trick for the cyberpunk HUD theme
    submitBtn.innerText = "ENCRYPTING TRANSMISSION...";
    
    // 4. Construct a cleanly formatted plain-text layout for WhatsApp
    const structuredText = 
`⚡ *NEW GRID TRANSMISSION* ⚡
---------------------------------
👤 *Operator:* ${name}
📧 *Routing Addr:* ${email}
💬 *Message Data:* ${message}
---------------------------------`;

    // 5. URL encode the message strings safely
    const encodedMessage = encodeURIComponent(structuredText);
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // 6. Execute the channel handoff after a quick delay for visual effect
    setTimeout(() => {
        submitBtn.innerText = originalText;
        
        // Opens WhatsApp (web client on desktop, native application on mobile devices)
        window.open(whatsappURL, '_blank');
        
        // Reset the input sheets
        formElement.reset();
    }, 800);
}
// Central Repository Portfolio Data Array Mapping Link Nodes
const portfolioRepository = [
    {
        title: "Cinematic Portfolio Website",
        description: "An immersive showcase constructed with highly stylized HUD components and liquid reactive interface layouts.",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80",
        techStack: " JS, CSS Grid Layouts",
        galleryImages: [
            "pro.png",
            "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
             "po.png",
             "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
            "can.png",
        
            ]
    },
    {
        title: "Workshop",
        description: "By working on real-world projects and collaborating with mentors and team members. I enhanced my skills in HTML, CSS, JavaScript, PHP, and MySQL while learning industry best practices for designing",
        image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
        techStack: "Frontend: HTML5, CSS3, JavaScript, Bootstrap, Responsive Design",
        galleryImages: [
            "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
          "shop.jpeg",
           
            "work.jpeg",
           "lara.jpeg",

        ]

    },
    {
        title: "Full-Stack E-Commerce System",
        description: "A comprehensive platform with secure authentication, cart management, and database integration.",
        image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
        techStack: "Html, Css, js, mysql,Php",
        galleryImages: [
            "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
      
        ]
    }
];
    
let currentActiveIn
x = 0;
const modalOverlayNode = document.getElementById("globalShowcaseModal");
const homePageNode = document.getElementById("homePage");
const detailsPageNode = document.getElementById("detailsPage");

// Open global lightbox dialog view pane
function openShowcaseModal(index) {
    currentActiveIndex = index;
    renderModalDataNode();
    if(modalOverlayNode) modalOverlayNode.classList.add("active");
}

// Map structural identifiers down to text elements
function renderModalDataNode() {
    const currentItem = portfolioRepository[currentActiveIndex];
    const imgEl = document.getElementById("modalImg");
    const titleEl = document.getElementById("modalTitle");
    const descEl = document.getElementById("modalDesc");
    
    if(imgEl) imgEl.src = currentItem.image;
    if(titleEl) titleEl.innerText = currentItem.title;
    if(descEl) descEl.innerText = currentItem.description;
}

// Cycle project index nodes forward circular loop pattern
function loadNextProjectNode() {
    currentActiveIndex = (currentActiveIndex + 1) % portfolioRepository.length;
    renderModalDataNode();
}

function closeShowcaseModal() {
    if(modalOverlayNode) modalOverlayNode.classList.remove("active");
}

// NAVIGATION ENGINE LAYER: Switches Views smoothly inside experience.html
function goToDedicatedProjectPage() {
    closeShowcaseModal();
    const selectedProject = portfolioRepository[currentActiveIndex];
    
    const titleEl = document.getElementById("projectTitle");
    const descEl = document.getElementById("projectDesc");
    const techEl = document.getElementById("projectTech");
    const imgContainer = document.getElementById("imagesStack");

    if(titleEl) titleEl.innerText = selectedProject.title;
    if(descEl) descEl.innerText = selectedProject.description;
    if(techEl) techEl.innerText = selectedProject.techStack;

    if(imgContainer) {
        imgContainer.innerHTML = ""; // Flush previous stacks entries clear
        selectedProject.galleryImages.forEach(srcPath => {
            const cardDiv = document.createElement("div");
            cardDiv.className = "gallery-card";
            
            const imageTag = document.createElement("img");
            imageTag.src = srcPath;
            imageTag.alt = "Extended Presentation Screen Mock Asset";
            
            cardDiv.appendChild(imageTag);
            imgContainer.appendChild(cardDiv);
        });
    }

    if(homePageNode && detailsPageNode) {
        homePageNode.classList.remove("active-view");
        detailsPageNode.classList.add("active-view");
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToHomeGrid() {
    if(homePageNode && detailsPageNode) {
        detailsPageNode.classList.remove("active-view");
        homePageNode.classList.add("active-view");
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
}

function closeModalOnBackground(event) {
    if (event.target.classList.contains('hud-modal-overlay')) {
        closeShowcaseModal();
    }
}

//1 video  last part loop
 
    const video = document.getElementById('hero-video');
    
    // Set the time where you want the loop to restart (in seconds)
    const loopStartTime = 5.0; 

    video.addEventListener('timeupdate', function() {
        // If the video is near the end, jump back to the start time
        if (this.currentTime >= (this.duration - 0.2)) {
            this.currentTime = loopStartTime;
            this.play();
        }
    });