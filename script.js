// MOBILE NAVIGATION
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("active");
});

// CLOSE MENU AFTER CLICKING A LINK
const navigationLinks = document.querySelectorAll("#navigation a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("active");
    });
});

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (contactForm.checkValidity()) {
        formMessage.textContent =
            "Thank you! Your message has been checked successfully.";

        contactForm.reset();
    } else {
        contactForm.reportValidity();
    }
});

// MODULE 5 MAINTENANCE CHECKLIST
const tasks = document.querySelectorAll(".maintenance-task");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const resetButton = document.getElementById("resetChecklist");

// RESTORE SAVED CHECKLIST
const savedTasks = JSON.parse(
    localStorage.getItem("beeAwareTasks") || "[]"
);

tasks.forEach(function (task, index) {
    task.checked = savedTasks[index] === true;

    task.addEventListener("change", updateChecklist);
});

// UPDATE CHECKLIST PROGRESS
function updateChecklist() {
    let completed = 0;
    const taskStatus = [];

    tasks.forEach(function (task) {
        if (task.checked) {
            completed++;
        }

        taskStatus.push(task.checked);
    });

    const percentage = Math.round(
        (completed / tasks.length) * 100
    );

    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "% completed";

    localStorage.setItem(
        "beeAwareTasks",
        JSON.stringify(taskStatus)
    );
}

// RESET CHECKLIST
resetButton.addEventListener("click", function () {
    tasks.forEach(function (task) {
        task.checked = false;
    });

    localStorage.removeItem("beeAwareTasks");
    updateChecklist();
});

// DISPLAY CURRENT YEAR
document.getElementById("currentYear").textContent =
    new Date().getFullYear();

// INITIAL CHECKLIST UPDATE
updateChecklist();