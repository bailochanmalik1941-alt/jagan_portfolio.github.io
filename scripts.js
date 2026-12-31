
/* =================================
   PORTFOLIO CONFIGURATION
================================= */

// Change this to your actual email.
const portfolioEmail = "your.email@example.com";


/* =================================
   SKILLS DATA
================================= */

const skills = [

    {
        name: "HTML & CSS",
        detail: "Responsive layouts · UI styling",
        number: "01"
    },

    {
        name: "JavaScript",
        detail: "Interactive web experiences",
        number: "02"
    },

    {
        name: "Python",
        detail: "Programming · Problem solving",
        number: "03"
    },

    {
        name: "Graphic Design",
        detail: "Visual identity · Creative design",
        number: "04"
    }

];


/* =================================
   PROJECTS DATA
================================= */

const projects = [

    {
        title: "Tic-Tac-Toe",

        category: "JAVASCRIPT / GAME",

        description:
            "A clean two-player game with interactive turns and a clear winner state.",

        symbol: "✕",

        color: "linear-gradient(135deg,#d4f05a,#88a923)",

        symbolColor: "#1c2925",

        link: "#",

        linkText: "View project ↗"
    },

    {
        title: "Snake Game",

        category: "JAVASCRIPT / GAME",

        description:
            "A classic arcade-inspired snake game with keyboard controls and score tracking.",

        symbol: "〰",

        color: "linear-gradient(135deg,#ff9a70,#e6533e)",

        symbolColor: "#fff7ee",

        link: "#",

        linkText: "View project ↗"
    },

    {
        title: "Creative Design",

        category: "GRAPHIC DESIGN",

        description:
            "A visual design concept focused on strong composition, color and typography.",

        symbol: "✳",

        color: "linear-gradient(135deg,#9bb8d0,#587f9b)",

        symbolColor: "#f7f3e9",

        link: "#",

        linkText: "View project ↗"
    },
    {
    title: "Python Calculator",
    category: "PYTHON / PROGRAMMING",
    description: "A calculator application built using Python.",
    symbol: "＋",
    color: "linear-gradient(135deg,#d4f05a,#ff704d)",
    symbolColor: "#17211f",
    link: "https://github.com/yourusername/calculator",
    linkText: "View on GitHub ↗"
    }

];


/* =================================
   DISPLAY SKILLS
================================= */

const skillsGrid = document.querySelector("#skillsGrid");

skillsGrid.innerHTML = skills.map(skill => `

    <article class="skill-card">

        <span class="skill-no">
            ${skill.number}
        </span>

        <h3>${skill.name}</h3>

        <p>${skill.detail}</p>

    </article>

`).join("");


/* =================================
   3D PROJECT SLIDER
================================= */

let current = 0;

const stage = document.querySelector("#projectStage");

const dots = document.querySelector("#sliderDots");

const counter = document.querySelector("#slideCounter");

const projectList = document.querySelector("#projectList");


function renderProjects() {

    stage.innerHTML = projects.map((project, index) => {

        let position;

        if (index === current) {

            position = "active";

        } else if (
            index === (current - 1 + projects.length) % projects.length
        ) {

            position = "left";

        } else if (
            index === (current + 1) % projects.length
        ) {

            position = "right";

        } else {

            position = "hidden";

        }

        return `

            <article class="project-card ${position}">

                <div class="project-visual"
                    style="background:${project.color};
                    color:${project.symbolColor}">

                    <span class="project-symbol">
                        ${project.symbol}
                    </span>

                </div>

                <div class="project-info">

                    <small>${project.category}</small>

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <a class="project-link"
                        href="${project.link}"
                        target="_blank"
                        rel="noopener">

                        ${project.linkText}

                    </a>

                </div>

            </article>

        `;

    }).join("");


    // Slider indicators

    dots.innerHTML = projects.map((_, index) => `

        <button
            class="${index === current ? "active" : ""}"
            aria-label="Show project ${index + 1}"
            data-index="${index}">

        </button>

    `).join("");


    // Project counter

    counter.textContent =

        `${String(current + 1).padStart(2, "0")}
        /
        ${String(projects.length).padStart(2, "0")}`;


    // Project list

    projectList.innerHTML = projects.map((project, index) => `

        <div class="project-list-item">

            <span>0${index + 1}</span>

            ${project.title}

            <span>↗</span>

        </div>

    `).join("");

}


/* =================================
   SLIDER NAVIGATION
================================= */

function moveSlide(direction) {

    current =
        (current + direction + projects.length) % projects.length;

    renderProjects();

}


// Previous button

document.querySelector(".prev").addEventListener("click", () => {

    moveSlide(-1);

});


// Next button

document.querySelector(".next").addEventListener("click", () => {

    moveSlide(1);

});


// Dot navigation

dots.addEventListener("click", event => {

    const button = event.target.closest("button[data-index]");

    if (button) {

        current = Number(button.dataset.index);

        renderProjects();

    }

});


/* =================================
   MOBILE TOUCH SLIDER
================================= */

let touchStartX = 0;

stage.addEventListener("touchstart", event => {

    touchStartX = event.changedTouches[0].screenX;

}, { passive: true });


stage.addEventListener("touchend", event => {

    const distance =
        event.changedTouches[0].screenX - touchStartX;

    if (Math.abs(distance) > 45) {

        moveSlide(distance < 0 ? 1 : -1);

    }

}, { passive: true });


/* =================================
   MOBILE NAVIGATION
================================= */

const menuButton = document.querySelector(".menu-toggle");

const nav = document.querySelector(".nav-links");


menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


/* =================================
   EMAIL CONTACT
================================= */

document.querySelector("#emailLink").href =

    `mailto:${portfolioEmail}?subject=${
        encodeURIComponent("Hello from your portfolio")
    }`;

document.querySelector("#emailText").textContent = portfolioEmail;


/* =================================
   CURRENT YEAR
================================= */

document.querySelector("#year").textContent =

    new Date().getFullYear();


/* =================================
   INITIALIZE WEBSITE
================================= */

renderProjects();
