
/* =================================
   PORTFOLIO CONFIGURATION
================================= */

// Replace with your actual email address.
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

        description:
            "A calculator application built using Python.",

        symbol: "＋",

        color: "linear-gradient(135deg,#d4f05a,#ff704d)",

        symbolColor: "#17211f",

        link: "https://github.com/yourusername/calculator",

        linkText: "View on GitHub ↗"
    }

];


/* =================================
   WEBSITE INITIALIZATION
================================= */

document.addEventListener("DOMContentLoaded", function () {

    // HTML elements

    const skillsGrid = document.getElementById("skillsGrid");

    const stage = document.getElementById("projectStage");

    const dots = document.getElementById("sliderDots");

    const counter = document.getElementById("slideCounter");

    const projectList = document.getElementById("projectList");

    const previousButton = document.querySelector(".slider-arrow.prev");

    const nextButton = document.querySelector(".slider-arrow.next");

    const menuButton = document.querySelector(".menu-toggle");

    const nav = document.querySelector(".nav-links");

    const emailLink = document.getElementById("emailLink");

    const emailText = document.getElementById("emailText");

    const year = document.getElementById("year");


    // Check required elements

    if (!skillsGrid || !stage || !dots || !counter || !projectList) {

        console.error("Required portfolio HTML elements are missing.");

        return;

    }


    /* =================================
       DISPLAY SKILLS
    ================================= */

    function renderSkills() {

        skillsGrid.innerHTML = skills.map(skill => {

            return `

                <article class="skill-card">

                    <span class="skill-no">
                        ${skill.number}
                    </span>

                    <h3>
                        ${skill.name}
                    </h3>

                    <p>
                        ${skill.detail}
                    </p>

                </article>

            `;

        }).join("");

    }


    /* =================================
       PROJECT SLIDER
    ================================= */

    let current = 0;


    function renderProjects() {

        // Display project cards

        stage.innerHTML = projects.map((project, index) => {

            let position = "hidden";


            if (index === current) {

                position = "active";

            }

            else if (
                index === (current - 1 + projects.length) % projects.length
            ) {

                position = "left";

            }

            else if (
                index === (current + 1) % projects.length
            ) {

                position = "right";

            }


            return `

                <article class="project-card ${position}">

                    <div class="project-visual"

                        style="
                            background: ${project.color};
                            color: ${project.symbolColor};
                        ">

                        <span class="project-symbol">
                            ${project.symbol}
                        </span>

                    </div>


                    <div class="project-info">

                        <small>
                            ${project.category}
                        </small>

                        <h3>
                            ${project.title}
                        </h3>

                        <p>
                            ${project.description}
                        </p>

                        <a class="project-link"

                            href="${project.link}"

                            ${project.link !== "#" ?
                                'target="_blank" rel="noopener noreferrer"' : ""}>

                            ${project.linkText}

                        </a>

                    </div>

                </article>

            `;

        }).join("");


        // Display slider dots

        dots.innerHTML = projects.map((project, index) => {

            return `

                <button

                    type="button"

                    class="${index === current ? "active" : ""}"

                    data-index="${index}"

                    aria-label="Show ${project.title}"

                    aria-current="${index === current ? "true" : "false"}">

                </button>

            `;

        }).join("");


        // Update project counter

        counter.textContent =

            `${String(current + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;


        // Display project list

        projectList.innerHTML = projects.map((project, index) => {

            return `

                <div class="project-list-item"

                    data-index="${index}"

                    tabindex="0"

                    role="button"

                    aria-label="Show ${project.title}">

                    <span>
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <span>
                        ${project.title}
                    </span>

                    <span>↗</span>

                </div>

            `;

        }).join("");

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

    if (previousButton) {

        previousButton.addEventListener("click", function () {

            moveSlide(-1);

        });

    }


    // Next button

    if (nextButton) {

        nextButton.addEventListener("click", function () {

            moveSlide(1);

        });

    }


    // Dot navigation

    dots.addEventListener("click", function (event) {

        const button = event.target.closest("button[data-index]");

        if (!button) return;

        current = Number(button.dataset.index);

        renderProjects();

    });


    // Project list navigation

    projectList.addEventListener("click", function (event) {

        const item = event.target.closest(".project-list-item");

        if (!item) return;

        current = Number(item.dataset.index);

        renderProjects();

    });


    // Keyboard navigation for project list

    projectList.addEventListener("keydown", function (event) {

        if (event.key !== "Enter" && event.key !== " ") return;

        const item = event.target.closest(".project-list-item");

        if (!item) return;

        event.preventDefault();

        current = Number(item.dataset.index);

        renderProjects();

    });


    /* =================================
       MOBILE TOUCH SLIDER
    ================================= */

    let touchStartX = 0;


    stage.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

    }, { passive: true });


    stage.addEventListener("touchend", function (event) {

        const touchEndX = event.changedTouches[0].screenX;

        const distance = touchEndX - touchStartX;


        if (Math.abs(distance) > 45) {

            moveSlide(distance < 0 ? 1 : -1);

        }

    }, { passive: true });


    /* =================================
       MOBILE NAVIGATION
    ================================= */

    if (menuButton && nav) {

        menuButton.setAttribute("aria-expanded", "false");


        menuButton.addEventListener("click", function () {

            const isOpen = nav.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });


        nav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                nav.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

    }


    /* =================================
       EMAIL CONTACT
    ================================= */

    if (emailLink && emailText) {

        emailLink.href =

            `mailto:${portfolioEmail}?subject=${encodeURIComponent("Hello from your portfolio")}`;

        emailText.textContent = portfolioEmail;

    }


    /* =================================
       CURRENT YEAR
    ================================= */

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    /* =================================
       START WEBSITE
    ================================= */

    renderSkills();

    renderProjects();


    console.log("Portfolio loaded successfully!");

});
