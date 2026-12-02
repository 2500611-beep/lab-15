// Name: Laraib Aziz | Registration No: 2500611
const KEY = "laraib-sprint-tasks";
const SEED = [
  { id: "1", title: "Connect cart to the API", description: "Connect the shopping cart frontend to the REST API.", status: "todo", assignee: "Laraib" },
  { id: "2", title: "Design checkout page", description: "Create a responsive checkout page.", status: "doing", assignee: "Ayesha" },
  { id: "3", title: "Test login flow", description: "Check the login and logout flow.", status: "done", assignee: "Ali" }
];
function read() {
  try { const saved = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(saved) ? saved : SEED; }
  catch { return SEED; }
}
function save(tasks) { localStorage.setItem(KEY, JSON.stringify(tasks)); }
function clean(input) {
  return {
    title: String(input.title || "").trim(),
    description: String(input.description || "").trim(),
    status: ["todo", "doing", "done"].includes(input.status) ? input.status : "todo",
    assignee: String(input.assignee || "").trim()
  };
}
export const tasksApi = {
  async list() { return read(); },
  async create(input) {
    const data = clean(input);
    if (!data.title) throw new Error("Title is required");
    const tasks = read(); const task = { ...data, id: crypto.randomUUID() };
    save([...tasks, task]); return task;
  }
};
