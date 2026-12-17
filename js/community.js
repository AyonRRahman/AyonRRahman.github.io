
/* =========================================
   Community Services Loader
   ========================================= */

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}


async function loadCommunity() {

    const container = document.getElementById(
        "community-container"
    );

    if (!container) return;

    try {

        const response = await fetch("./data/community.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const categories = await response.json();

        if (!Array.isArray(categories)) {
            throw new Error("Invalid community data.");
        }

        const fragment = document.createDocumentFragment();

        // Generate each category section

        for (const category of categories) {

            if (!Array.isArray(category.activities)) continue;

            if (!category.activities.length) continue;

            const section = createElement(
                "section",
                "community-section"
            );

            section.append(
                createElement("h2", "", category.category)
            );

            // Generate each activity

            for (const activity of category.activities) {

                const article = createElement(
                    "article",
                    "community-entry"
                );

                article.append(
                    createElement("h3", "", activity.title)
                );

                // Organization

                if (activity.organization) {

                    article.append(
                        createElement(
                            "p",
                            "community-organization",
                            activity.organization
                        )
                    );
                }

                // Date

                if (activity.date) {

                    article.append(
                        createElement(
                            "p",
                            "community-date",
                            activity.date
                        )
                    );
                }

                // Description

                if (activity.description) {

                    article.append(
                        createElement(
                            "p",
                            "community-description",
                            activity.description
                        )
                    );
                }

                // Optional photograph

                if (activity.image) {

                    const image = createElement(
                        "img",
                        "community-image"
                    );

                    image.src = activity.image;

                    image.alt =
                        activity.imageAlt || activity.title;

                    image.loading = "lazy";

                    image.addEventListener("error", () => {
                        image.remove();
                    });

                    article.append(image);
                }

                // Optional external links

                if (Array.isArray(activity.links)) {

                    const links = createElement(
                        "div",
                        "community-links"
                    );

                    for (const item of activity.links) {

                        let url;

                        try {
                            url = new URL(
                                item.url,
                                document.baseURI
                            );
                        } catch {
                            continue;
                        }

                        if (!["http:", "https:"].includes(
                            url.protocol
                        )) {
                            continue;
                        }

                        const link = createElement("a");

                        link.href = url.href;
                        link.target = "_blank";
                        link.rel = "noopener noreferrer";

                        const icon = createElement(
                            "i",
                            "fa-solid fa-arrow-up-right-from-square"
                        );

                        icon.setAttribute("aria-hidden", "true");

                        link.append(icon, " " + item.label);

                        links.append(link);
                    }

                    if (links.childElementCount) {
                        article.append(links);
                    }
                }

                section.append(article);
            }

            fragment.append(section);
        }

        container.replaceChildren(fragment);

        if (!container.childElementCount) {

            container.append(
                createElement(
                    "p",
                    "community-status",
                    "No activities available."
                )
            );
        }

    } catch (error) {

        console.error(
            "Error loading community activities:",
            error
        );

        container.replaceChildren(
            createElement(
                "p",
                "community-status",
                "Unable to load community activities."
            )
        );
    }
}


document.addEventListener(
    "DOMContentLoaded",
    loadCommunity
);
