// ===== Local variables to make the page dynamic =====

// You can change this name to whatever you like
const applicantName = "Rohan"; // local variable
const positionName = "Frontend Intern";

// DeepThought tech stack – rendered as chips
const techStack = [
  "MongoDB",
  "Node.js",
  "NodeBB",
  "Express",
  "Confluence",
  "Kafka",
  "Nginx",
  "React Native",
  "Vanilla JavaScript"
];

// Tasks list – built dynamically on the page
const tasks = [
  {
    id: "Task 1",
    title: "Webpage creation from Figma",
    tagline:
      "Recreate the provided Figma design using semantic HTML and modern CSS.",
    outcome:
      "This checks your understanding of layout, spacing, typography and responsiveness."
  },
  {
    id: "Task 2",
    title: "Dynamic behavior with JavaScript",
    tagline:
      "Use a local variable (or JSON object) to make at least one part of the page dynamic.",
    outcome:
      "This tests your ability to implement logic and connect data with the UI."
  }
];

// ===== Apply dynamic content to the DOM =====
document.addEventListener("DOMContentLoaded", () => {
  // Hero text using applicantName + positionName
  const heroTitle = document.getElementById("hero-title");
  const heroSubtitle = document.getElementById("hero-subtitle");

  heroTitle.textContent = `${positionName} Assignment`;
  heroSubtitle.textContent = `Hi ${applicantName}, your challenge is to convert the Figma design into a responsive webpage and add a small dynamic feature using JavaScript.`;

  // CTA button scrolls to tasks section
  const ctaBtn = document.getElementById("cta-btn");
  ctaBtn.addEventListener("click", () => {
    const tasksSection = document.getElementById("tasks");
    tasksSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Render Tech Stack chips from local array
  const techStackList = document.getElementById("tech-stack-list");
  techStack.forEach((item) => {
    const li = document.createElement("li");
    li.className = "chip";
    li.textContent = item;
    techStackList.appendChild(li);
  });

  // Render Assignment Tasks from local array of objects
  const tasksContainer = document.getElementById("tasks-container");

  tasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card";

    card.innerHTML = `
      <div class="task-meta">${task.id}</div>
      <div class="task-title">${task.title}</div>
      <div class="task-tagline">${task.tagline}</div>
      <div class="task-meta">${task.outcome}</div>
    `;

    tasksContainer.appendChild(card);
  });

  // Dynamic year in footer
  const yearSpan = document.getElementById("current-year");
  yearSpan.textContent = new Date().getFullYear();
});
