// Load project entries from the existing JSON file.

async function loadProjects() {

    const container = document.getElementById('projects-container');

    if (!container) return;

    function element(tag, className, text) {

        const node = document.createElement(tag);

        if (className) node.className = className;
        if (text) node.textContent = text;

        return node;
    }

    try {

        // Load projects from JSON
        const response = await fetch('./data/projects.json');

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const projects = await response.json();

        if (!Array.isArray(projects)) {
            throw new Error('Expected an array');
        }

        const fragment = document.createDocumentFragment();

        for (const project of projects) {

            const article = element('article', 'project-entry');
            const content = element('div', 'project-content');


            // Optional project image
            if (project.image) {

                const image = element('img', 'project-image');

                image.src = project.image;
                image.alt = project.imageAlt || project.title;
                image.loading = 'lazy';

                image.addEventListener('error', () => image.remove());

                article.append(image);
            }


            // Project title
            content.append(
                element('h2', '', project.title)
            );


            // Optional project date
            if (project.date) {

                content.append(
                    element('p', 'project-date', String(project.date))
                );
            }


            // Short project description
            if (project.desc) {

                content.append(
                    element('p', 'project-summary', project.desc)
                );
            }


            // Detailed project description
            if (project.details) {

                content.append(
                    element('p', 'project-details', project.details)
                );
            }


            // Technology tags
            if (Array.isArray(project.tags) && project.tags.length) {

                const tags = element('div', 'project-tags');

                for (const tag of project.tags) {

                    tags.append(
                        element('span', '', tag)
                    );
                }

                content.append(tags);
            }


            // Project links
            const links = element('div', 'project-links');

            for (const [key, label, icon] of [

                ['github', 'GitHub', 'fa-brands fa-github'],

                ['report', 'Report', 'fa-regular fa-file-pdf'],

                ['video', 'Demo', 'fa-solid fa-circle-play']

            ]) {

                if (!project[key]) continue;

                let url;

                try {

                    url = new URL(project[key], document.baseURI);

                } catch {

                    continue;
                }

                if (!['https:', 'http:'].includes(url.protocol)) {
                    continue;
                }

                const link = element('a');

                link.href = url.href;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';

                const symbol = element('i', icon);

                symbol.setAttribute('aria-hidden', 'true');

                link.append(symbol, ` ${label}`);

                links.append(link);
            }


            // Add links only if available
            if (links.childElementCount) {

                content.append(links);
            }


            // Add completed project
            article.append(content);

            fragment.append(article);
        }


        // Display all projects
        container.replaceChildren(fragment);


        // Handle empty project list
        if (!projects.length) {

            container.append(
                element(
                    'p',
                    'project-status',
                    'No projects available.'
                )
            );
        }

    } catch (error) {

        console.error('Error loading projects:', error);

        container.replaceChildren(

            element(
                'p',
                'project-status',
                'Unable to load projects. Please try again later.'
            )
        );
    }
}


// Initialize when the page is loaded
document.addEventListener('DOMContentLoaded', loadProjects);