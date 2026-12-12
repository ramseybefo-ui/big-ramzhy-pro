
function showPage(page) {
  document.querySelectorAll(".page").forEach(function(section) {
    section.classList.remove("active");
  });

  const selected = document.getElementById(page);

  if (selected) {
    selected.classList.add("active");
  }

  document.querySelectorAll(".navigation button").forEach(function(button) {
    button.classList.remove("active");
  });

  window.scrollTo(0, 0);
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

const demoTasks = [
  {
    title: "TikTok Creator Partnership",
    description: "Create an original sponsored video.",
    reward: "₦500"
  },
  {
    title: "Instagram Sponsored Post",
    description: "Create an original sponsored post.",
    reward: "₦350"
  },
  {
    title: "YouTube Creator Campaign",
    description: "Produce an original campaign video.",
    reward: "₦700"
  }
];

function displayTasks() {
  const taskList = document.getElementById("task-list");

  taskList.innerHTML = "";

  demoTasks.forEach(function(task) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.textContent = task.description;

    const reward = document.createElement("b");
    reward.textContent = "Reward: " + task.reward;

    const button = document.createElement("button");
    button.textContent = "View Task";

    button.addEventListener("click", function() {
      alert("This is a demonstration task. Real task details will be added later.");
    });

    card.append(title, description, reward, button);
    taskList.appendChild(card);
  });
}

document.getElementById("campaign-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.getElementById("campaign-title").value;
  const platform = document.getElementById("campaign-platform").value;

  document.getElementById("campaign-message").textContent =
    "Campaign preview: " + title + " on " + platform +
    ". This is demonstration data and has not been saved.";

  this.reset();
});

displayTasks();

function showPage(page) {
  document.querySelectorAll(".page").forEach(function(section) {
    section.classList.remove("active");
  });

  const selected = document.getElementById(page);

  if (selected) {
    selected.classList.add("active");
  }

  document.querySelectorAll(".navigation button").forEach(function(button) {
    button.classList.remove("active");
  });

  window.scrollTo(0, 0);
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

const demoTasks = [
  {
    id: 1,
    title: "TikTok Creator Partnership",
    platform: "TikTok",
    description: "Create an original sponsored video for a campaign.",
    instructions: "Create an original video, clearly disclose the sponsorship and submit its public URL.",
    reward: 500
  },
  {
    id: 2,
    title: "Instagram Sponsored Post",
    platform: "Instagram",
    description: "Create an original sponsored post.",
    instructions: "Create a quality original post and disclose the sponsorship.",
    reward: 350
  },
  {
    id: 3,
    title: "YouTube Creator Campaign",
    platform: "YouTube",
    description: "Produce an original campaign video.",
    instructions: "Create an original video following the campaign brief.",
    reward: 700
  },
  {
    id: 4,
    title: "Facebook Product Feature",
    platform: "Facebook",
    description: "Create a sponsored product feature.",
    instructions: "Publish original promotional content with sponsorship disclosure.",
    reward: 400
  },
  {
    id: 5,
    title: "X Sponsored Content",
    platform: "Twitter (X)",
    description: "Write an original sponsored post.",
    instructions: "Create an original post and disclose the partnership.",
    reward: 300
  }
];

let selectedTask = null;

function displayTasks() {
  const taskList = document.getElementById("task-list");
  const search = document.getElementById("task-search").value.toLowerCase();
  const filter = document.getElementById("task-filter").value;
  const noTasks = document.getElementById("no-tasks");

  taskList.innerHTML = "";

  const filteredTasks = demoTasks.filter(function(task) {
    const matchesSearch =
      task.title.toLowerCase().includes(search) ||
      task.description.toLowerCase().includes(search);

    const matchesPlatform =
      filter === "All" || task.platform === filter;

    return matchesSearch && matchesPlatform;
  });

  noTasks.hidden = filteredTasks.length > 0;

  filteredTasks.forEach(function(task) {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = task.title;

    const platform = document.createElement("p");
    platform.className = "muted";
    platform.textContent = task.platform;

    const description = document.createElement("p");
    description.textContent = task.description;

    const reward = document.createElement("b");
    reward.className = "price";
    reward.textContent = "Reward: ₦" + task.reward;

    const button = document.createElement("button");
    button.textContent = "View Campaign";

    button.addEventListener("click", function() {
      openTask(task.id);
    });

    card.append(title, platform, description, reward, button);
    taskList.appendChild(card);
  });
}

function openTask(id) {
  selectedTask = demoTasks.find(function(task) {
    return task.id === id;
  });

  if (!selectedTask) return;

  document.getElementById("detail-platform").textContent =
    selectedTask.platform;

  document.getElementById("detail-title").textContent =
    selectedTask.title;

  document.getElementById("detail-description").textContent =
    selectedTask.description;

  document.getElementById("detail-reward").textContent =
    "Reward: ₦" + selectedTask.reward;

  document.getElementById("detail-instructions").textContent =
    selectedTask.instructions;

  document.getElementById("submission-message").textContent = "";

  document.getElementById("submission-form").reset();

  showPage("task-details");
}

document.getElementById("task-search").addEventListener(
  "input", displayTasks
);

document.getElementById("task-filter").addEventListener(
  "change", displayTasks
);

document.getElementById("submission-form").addEventListener(
  "submit", function(event) {
    event.preventDefault();

    if (!selectedTask) return;

    document.getElementById("submission-message").textContent =
      "Demonstration submission received. It has not been saved or sent to an administrator.";

    this.reset();
  }
);

document.getElementById("campaign-form").addEventListener(
  "submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("campaign-title").value;
    const platform = document.getElementById("campaign-platform").value;

    document.getElementById("campaign-message").textContent =
      "Campaign preview: " + title + " on " + platform +
      ". Demonstration only; nothing has been saved.";

    this.reset();
  }
);

displayTasks();
