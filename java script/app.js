console.log("app.js is connected!");

// ===== Task 1: Data in variables =====

const profile = {
    name: "Fatima",
    role: "Software Engineering Student",
    city: "Nigeria",
    yearStarted: 2026,

    skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Web Design"
    ]
};

// Using a template literal to display profile information
console.log(
    `Hello, my name is ${profile.name}. I am a ${profile.role} based in ${profile.city}.`
);


// ===== Task 2: Time-based greeting =====

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good morning, welcome to my profile!";
} else if (currentHour < 18) {
    greeting.textContent = "Good afternoon, welcome to my profile!";
} else {
    greeting.textContent = "Good evening, welcome to my profile!";
}


// ===== Task 3: Skills from an array =====

const skillsList = document.getElementById("skills-list");
const skillsCount = document.getElementById("skills-count");

// Function to display skills
function displaySkills(skills) {

    skillsList.textContent = "";

    if (skills.length === 0) {
        const message = document.createElement("li");
        message.textContent = "No matching skills";
        skillsList.appendChild(message);
        return;
    }

    for (const skill of skills) {

        const listItem = document.createElement("li");

        listItem.textContent = skill;

        listItem.classList.add("skill");

        skillsList.appendChild(listItem);
    }
}

// Display all skills when the page loads
displaySkills(profile.skills);

// Display total number of skills
skillsCount.textContent = `Total skills: ${profile.skills.length}`;


// ===== Task 4: Projects from an array =====

const projects = [

    {
        title: "Registration Form",
        tech: "HTML, CSS, JavaScript",
        status: "Completed",
        link: "register.html",
        description: "A student registration form with validation."
    },

    {
        title: "Personal Website",
        tech: "HTML, CSS, JavaScript",
        status: "In Progress",
        link: "index.html",
        description: "A personal website showcasing my background and skills."
    },

    {
        title: "Web Design Practice",
        tech: "HTML, CSS",
        status: "Completed",
        link: "#skills",
        description: "A collection of web design practice projects."
    }

];


// Function to create a project card
function createProjectCard(project) {

    const article = document.createElement("article");

    article.classList.add("project-card");

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const technology = document.createElement("p");
    technology.textContent = `Technology: ${project.tech}`;

    const status = document.createElement("p");
    status.textContent = `Status: ${project.status}`;

    const link = document.createElement("a");
    link.href = project.link;
    link.textContent = "View Project";

    article.appendChild(heading);
    article.appendChild(description);
    article.appendChild(technology);
    article.appendChild(status);
    article.appendChild(link);

    return article;
}


// Display project cards on the page
const projectsGrid = document.getElementById("projects-grid");

for (const project of projects) {

    const projectCard = createProjectCard(project);

    projectsGrid.appendChild(projectCard);
}


// ===== Task 5: Count with array methods =====

const completedProjects = projects.filter(
    function(project) {
        return project.status === "Completed";
    }
);

const projectCount = document.getElementById("project-count");

projectCount.textContent =
    `${projects.length} projects, ${completedProjects.length} completed`;


// ===== Task 6: Show and hide button =====

const moreButton = document.getElementById("more-button");

const extraAbout = document.getElementById("extra-about");

moreButton.addEventListener("click", function() {

    extraAbout.classList.toggle("hidden");

    if (extraAbout.classList.contains("hidden")) {

        moreButton.textContent = "Show more about me";

    } else {

        moreButton.textContent = "Show less";

    }

});


// ===== Task 7: Skill filter =====

const skillSearch = document.getElementById("skill-search");

skillSearch.addEventListener("input", function() {

    const searchText = skillSearch.value.toLowerCase();

    const filteredSkills = profile.skills.filter(
        function(skill) {

            return skill.toLowerCase().includes(searchText);

        }
    );

    displaySkills(filteredSkills);

});


// ===== Bonus 1: Back to top button =====

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.remove("hidden");

    } else {

        backToTop.classList.add("hidden");

    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ===== Bonus 2: Years of learning =====

function getYearsLearning(yearStarted) {

    const currentYear = new Date().getFullYear();

    return currentYear - yearStarted;

}

const learningYears = document.getElementById("learning-years");

learningYears.textContent =
    `I have been learning software engineering for approximately ${getYearsLearning(profile.yearStarted)} years.`;