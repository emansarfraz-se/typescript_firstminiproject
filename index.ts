import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

interface Task {
  id: number;
  title: string;
  done: boolean;
}

const tasks: Task[] = [];
let nextId = 1;

function addTask(title: string): Task {
  const task: Task = { id: nextId++, title, done: false };
  tasks.push(task);
  return task;
}

function viewTasks() {
  if (tasks.length === 0) {
    console.log("No tasks yet.");
    return;
  }
  tasks.forEach((task) => {
    console.log(`${task.id}. [${task.done ? "x" : " "}] ${task.title}`);
  });
}

function completetask(id: number): boolean {
  const task = tasks.find((task) => task.id === id);
  if (task) {
    task.done = true;
    return true;
  }
  return false;
}

function deletetask(id: number): boolean {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return false;
  } else {
    tasks.splice(index, 1);
    return true;
  }
}

function showMenu() {
  console.log("\nTodo CLI");
  console.log("1. Add Task");
  console.log("2. View Tasks");
  console.log("3. Complete Task");
  console.log("4. Delete Task");
  console.log("5. Exit");

  rl.question("Choose an option: ", (option) => {
    switch (option) {
      case "1":
        rl.question("Enter task title: ", (title) => {
          const task = addTask(title);
          console.log(`Task added: ${task.title}`);
          showMenu();
        });
        break;

      case "2":
        viewTasks();
        showMenu();
        break;

      case "3":
        rl.question("Enter task ID to complete: ", (id) => {
          const taskId = parseInt(id);
          if (completetask(taskId)) {
            console.log(`Task ${taskId} marked as completed.`);
          } else {
            console.log(`Task ${taskId} not found.`);
          }
          showMenu();
        });
        break;

      case "4":
        rl.question("Enter task ID to delete: ", (id) => {
          const taskId = parseInt(id);
          if (deletetask(taskId)) {
            console.log(`Task ${taskId} deleted.`);
          } else {
            console.log(`Task ${taskId} not found.`);
          }
          showMenu();
        });
        break;

      case "5":
        console.log("Goodbye!");
        rl.close();
        break;

      default:
        console.log("Invalid option. Please try again.");
        showMenu();
        break;
    }
  });
} 

showMenu(); 