async function loadPublications() {

    const container = document.getElementById("publications-container");

    try {
        const response = await fetch("./data/publications.json");

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const publications = await response.json();

        // Sort by year, newest first
        publications.sort((a, b) => b.year - a.year);

        container.replaceChildren();

        let currentYear = null;

        publications.forEach(pub => {

            // Add year heading
            if (pub.year !== currentYear) {

                currentYear = pub.year;

                const heading = document.createElement("h3");
                heading.className = "publication-year";
                heading.textContent = currentYear;

                container.appendChild(heading);
            }

            // Create publication entry
            const article = document.createElement("article");
            article.className = "publication";

            // Publication title
            const title = document.createElement("h3");
            const link = document.createElement("a");

            link.href = pub.link;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = pub.title;

            title.appendChild(link);
            article.appendChild(title);

            // Authors
            const authors = document.createElement("p");
            authors.className = "authors";

            // Highlight my name
            const parts = pub.authors.split(
                /(Rahman,\s*M\.\s*R\.|Md\.?\s+Raqibur\s+Rahman)/gi
            );

            parts.forEach((part, index) => {

                if (index % 2 === 1) {
                    const bold = document.createElement("strong");
                    bold.textContent = part;
                    authors.appendChild(bold);
                } else {
                    authors.appendChild(document.createTextNode(part));
                }

            });

            article.appendChild(authors);

            // Publication venue
            const venue = document.createElement("p");
            venue.className = "venue";
            venue.textContent = `${pub.venue}, ${pub.year}`;

            article.appendChild(venue);

            // Paper link
            const links = document.createElement("div");
            links.className = "publication-links";

            const paperLink = document.createElement("a");
            paperLink.href = pub.link;
            paperLink.target = "_blank";
            paperLink.rel = "noopener noreferrer";
            paperLink.innerHTML =
                '<i class="fa-regular fa-file-lines" aria-hidden="true"></i> Paper';

            links.appendChild(paperLink);
            article.appendChild(links);

            container.appendChild(article);

        });

    } catch (error) {

        console.error("Error loading publications:", error);

        container.textContent = "Unable to load publications.";

    }
}

document.addEventListener("DOMContentLoaded", loadPublications);