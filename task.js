#!/usr/bin/env node
// Zero-dependency CLI todo list. Storage: tasks.json next to this file.

const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "tasks.json");

function loadTasks() {
  if (!fs.existsSync(DB_PATH)) return [];
  return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
}

function saveTasks(tasks) {
  fs.writeFileSync(DB_PATH, JSON.stringify(tasks, null, 2));
}

function nextId(tasks) {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

function cmdAdd(text) {
  if (!text) {
    console.error("Usage: task add <text>");
    process.exit(1);
  }
  const tasks = loadTasks();
  const task = { id: nextId(tasks), text, done: false, createdAt: new Date().toISOString() };
  tasks.push(task);
  saveTasks(tasks);
  console.log(`Added #${task.id}: ${task.text}`);
}

function cmdList() {
  const tasks = loadTasks();
  if (tasks.length === 0) {
    console.log("No tasks yet. Add one with: task add <text>");
    return;
  }
  for (const t of tasks) {
    const box = t.done ? "[x]" : "[ ]";
    console.log(`${box} #${t.id} ${t.text}`);
  }
}

function cmdDone(idArg) {
  const id = Number(idArg);
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    console.error(`No task with id ${idArg}`);
    process.exit(1);
  }
  task.done = true;
  saveTasks(tasks);
  console.log(`Done #${task.id}: ${task.text}`);
}

function cmdRemove(idArg) {
  const id = Number(idArg);
  const tasks = loadTasks();
  const next = tasks.filter((t) => t.id !== id);
  if (next.length === tasks.length) {
    console.error(`No task with id ${idArg}`);
    process.exit(1);
  }
  saveTasks(next);
  console.log(`Removed #${id}`);
}

function main() {
  const [, , cmd, ...rest] = process.argv;
  switch (cmd) {
    case "add":
      return cmdAdd(rest.join(" "));
    case "list":
    case undefined:
      return cmdList();
    case "done":
      return cmdDone(rest[0]);
    case "remove":
      return cmdRemove(rest[0]);
    default:
      console.error(`Unknown command: ${cmd}`);
      console.error("Commands: add <text> | list | done <id> | remove <id>");
      process.exit(1);
  }
}

main();
