document.addEventListener("DOMContentLoaded", () => {
  const addBtn = document.getElementById("add-btn");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  // Add task
  addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const listItem = document.createElement("li");
    listItem.className = "task-item";

    const taskSpan = document.createElement("span");
    taskSpan.textContent = taskText;

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "task-buttons";

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.innerHTML = "✔️";
    completeBtn.title = "Mark as complete";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.innerHTML = "❌";
    deleteBtn.title = "Delete task";

    // Complete task toggle
    completeBtn.addEventListener("click", () => {
      listItem.classList.toggle("completed");
    });

    // Delete task
    deleteBtn.addEventListener("click", () => {
      taskList.removeChild(listItem);
    });

    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(deleteBtn);
    listItem.appendChild(taskSpan);
    listItem.appendChild(buttonContainer);
    taskList.appendChild(listItem);

    taskInput.value = "";
    taskInput.focus();
  });

  // Optional: Add "Enter" key support
  taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      addBtn.click();
    }
  });
});
