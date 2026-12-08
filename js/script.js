const todoform = document.getElementById("todoform");
const addTodo = document.getElementById("addTodo");
const toDoList = document.getElementById("toDoList");


console.log(todoform.value);                                                                                                                                                                                                                                                            

addTodo.addEventListener("click", () => {
      toDoList.innerHTML += `
            <li id="${Math.floor(Math.random() * 1000)}">
                  <label>
                        <input type="checkbox">
                        <span class="task-text">${todoform.value}</span>
                  </label>
                  <button id="edit" class="btn-edit" aria-label="Modifier">✏️</button>
                  <button id="delete" class="btn-delete" aria-label="Supprimer">🗑️</button>
            </li>`
});

toDoList.addEventListener("click", (event) => {
      const deleteButton = event.target.closest(".btn-delete");
      if (!deleteButton) return;
      const task = event.target.closest("li")
      task.remove();
});


toDoList.addEventListener("click", (event) => {
  const editButton = event.target.closest(".btn-edit");
  if (!editButton) return;

  const task = event.target.closest("li");
  const taskText = task.querySelector(".task-text"); /* ??? : retrouver le span du texte dans ce li */;
console.log(taskText);
const newText = prompt("Modifier la tâche :", taskText.textContent);
if (newText === null || newText.trim() === "") return;
console.log(newText);

taskText.textContent  = newText.trim(); /* ??? : remplacer le texte affiché par newText */
});