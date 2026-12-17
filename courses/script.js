/* =========================================
   COURSE RESOURCE MANAGEMENT
========================================= */

let allResources = [];
let activeFilter = "all";
let loadState = "loading";


/* =========================================
   HELPER FUNCTION
========================================= */

function element(tag, className, text) {

    const node = document.createElement(tag);

    if (className) node.className = className;
    if (text) node.textContent = text;

    return node;
}


/* =========================================
   LOAD COURSE DATA
========================================= */

async function loadCourse() {

    const container = document.getElementById("resource-list");

    try {

        const response = await fetch(JSON_FILE);

        if (!response.ok) {

            throw new Error(`HTTP error: ${response.status}`);

        }

        const data = await response.json();

        if (!Array.isArray(data.resources)) {

            throw new Error("Invalid course resource data.");

        }


        // Set the course title

        document.getElementById("course-title").textContent =
            data.course_title;

        document.title =
            `${data.course_title} | Md Raqibur Rahman`;


        // Store all course resources

        allResources = data.resources;

        loadState = "ready";


        // Display resources

        filterItems(activeFilter);

    } catch (error) {

        loadState = "error";

        console.error("Course loading error:", error);

        container.replaceChildren(

            element(
                "p",
                "resource-status",
                "Unable to load course materials. Please try again later."
            )

        );

    }

}


/* =========================================
   RENDER COURSE RESOURCES
========================================= */

function renderResources(resources) {

    const container = document.getElementById("resource-list");

    container.replaceChildren();


    // Handle empty categories

    if (!resources.length) {

        container.append(

            element(
                "p",
                "resource-status",
                "No resources available in this category yet."
            )

        );

        return;
    }


    const fragment = document.createDocumentFragment();


    // Generate resource entries

    for (const item of resources) {

        const article = element("article", "resource");

        article.dataset.type = item.type;


        // Resource category

        const typeLabels = {

            lecture: "Lecture",
            exam: "Exam",
            assignment: "Assignment"

        };

        const type = element(

            "span",
            "resource-type",
            typeLabels[item.type] || "Resource"

        );

        article.append(type);


        // Resource title

        const heading = element("h3");

        let url;

        try {

            url = new URL(item.link, document.baseURI);

        } catch {

            url = null;

        }

        if (url && ["http:", "https:"].includes(url.protocol)) {

            const link = element("a", "", item.title);

            link.href = url.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";

            const icon = element(
                "i",
                "fa-solid fa-arrow-up-right-from-square"
            );

            icon.setAttribute("aria-hidden", "true");

            link.append(" ", icon);

            heading.append(link);

        } else {

            heading.textContent = item.title;

        }

        article.append(heading);


        // Resource description

        if (item.description) {

            article.append(

                element("p", "", item.description)

            );

        }

        fragment.append(article);

    }

    container.append(fragment);

}


/* =========================================
   FILTER COURSE RESOURCES
========================================= */

function filterItems(type) {

    activeFilter = type;


    // Update active filter button

    document.querySelectorAll(".filter-bar button")
        .forEach(button => {

            const isActive =
                button.dataset.filter === type;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


    // Preserve loading or error messages

    if (loadState !== "ready") return;


    // Filter resources

    const filteredResources = type === "all"

        ? allResources

        : allResources.filter(item => item.type === type);


    renderResources(filteredResources);

}


/* =========================================
   INITIALIZE COURSE PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Connect filter buttons

    document.querySelectorAll(".filter-bar button")
        .forEach(button => {

            button.addEventListener("click", () => {

                filterItems(button.dataset.filter);

            });

        });


    // Load course data

    loadCourse();

});