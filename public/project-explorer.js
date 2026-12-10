
const form = document.querySelector("#project-filter");
const topicSelect = document.querySelector("#topic");
const status = document.querySelector("#status");
const projects = document.querySelectorAll(".project-card");

async function filterProjects(topic, updateHistory = true) {
    status.textContent = "Loading projects...";

    try {
        const response = await fetch(
            "https://api.oq-134b.site/validate-inputs",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    inputs: { topic }
                })
            }
        );

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();
        const selectedTopic = data.inputs.topic;

        let count = 0;

        projects.forEach((project) => {
            const topics = JSON.parse(project.dataset.topics);

            const matches = selectedTopic === "all" || topics.includes(selectedTopic);

            project.hidden = !matches;

            if (matches) count++;
        });

        topicSelect.value = selectedTopic;

        status.textContent = count === 0 ? "No projects match this topic." : `${count} projects found.`;

        if (updateHistory) {
            const url = new URL(window.location);

            if (selectedTopic === "all") {
                url.searchParams.delete("topic");
            } else {
                url.searchParams.set("topic", selectedTopic);
            }

            history.pushState({}, "", url);
        }

    } catch (error) {
        status.textContent ="Unable to filter projects. Please try again.";
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    filterProjects(topicSelect.value);
});

// restore the filter when the page first loads.
const initialTopic= new URLSearchParams(window.location.search).get("topic") || "all";

filterProjects(initialTopic, false);

// restore the previous filter when using Back or Forward.
window.addEventListener("popstate", () => {
    const topic =new URLSearchParams(window.location.search).get("topic") || "all";

    filterProjects(topic, false);
});
