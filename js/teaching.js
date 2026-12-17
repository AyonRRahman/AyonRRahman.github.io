/* =========================================
   LOAD COURSES FROM JSON
========================================= */

async function loadCourses() {

    const container = document.getElementById("courses-list");

    if (!container) return;


    // Helper function to create HTML elements

    function element(tag, className, text) {

        const node = document.createElement(tag);

        if (className) node.className = className;
        if (text) node.textContent = text;

        return node;
    }


    try {

        // Load course information from JSON

        const response = await fetch("./data/courses.json");

        if (!response.ok) {

            throw new Error(`HTTP error: ${response.status}`);

        }

        const courses = await response.json();

        if (!Array.isArray(courses)) {

            throw new Error("Invalid course data.");

        }


        // Create a document fragment

        const fragment = document.createDocumentFragment();


        // Generate each course entry

        for (const course of courses) {

            const article = element("article", "course-entry");


            // Course title

            const title = element("h3", "", course.title);

            article.append(title);


            // Course description

            if (course.desc) {

                const description = element(
                    "p",
                    "course-description",
                    course.desc
                );

                article.append(description);

            }


            // Container for course links

            const links = element("div", "course-links");


            // Official NSU course page

            if (course.nsuLink) {

                const link = element("a");

                link.href = course.nsuLink;
                link.target = "_blank";
                link.rel = "noopener noreferrer";

                const icon = element(
                    "i",
                    "fa-solid fa-arrow-up-right-from-square"
                );

                icon.setAttribute("aria-hidden", "true");

                link.append(icon, " Official Course Page");

                links.append(link);

            }


            // Local course materials

            if (course.localLink) {

                const link = element("a", "materials-link");

                link.href = course.localLink;

                const icon = element(
                    "i",
                    "fa-solid fa-book-open"
                );

                icon.setAttribute("aria-hidden", "true");

                link.append(icon, " Course Materials");

                links.append(link);

            }


            // Add links only when available

            if (links.childElementCount) {

                article.append(links);

            }


            // Add completed course entry

            fragment.append(article);

        }


        // Display all courses

        container.replaceChildren(fragment);


        // Handle an empty course list

        if (!courses.length) {

            container.append(

                element(
                    "p",
                    "course-status",
                    "No courses available."
                )

            );

        }

    } catch (error) {

        console.error("Error loading courses:", error);

        container.replaceChildren(

            element(
                "p",
                "course-status",
                "Unable to load courses. Please try again later."
            )

        );

    }

}


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", loadCourses);