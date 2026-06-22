import { Task } from "@/types/task";

const fallbackDescriptions = [
  "Imported from the JSONPlaceholder public API.",
  "A seeded starter task used to demonstrate the app flow.",
  "This task can be edited, marked complete, or removed.",
  "A local task saved on the device after the first load.",
  "Useful for showing search, filter, and details navigation.",
];

export async function loadStarterTasks(): Promise<Task[]> {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");

    if (!response.ok) {
      throw new Error("Failed to fetch starter tasks");
    }

    const todos: Array<{ id: number; title: string; completed: boolean }> = await response.json();

    return todos.map((todo, index) => ({
      id: `seed-${todo.id}`,
      title: todo.title,
      description: fallbackDescriptions[index % fallbackDescriptions.length],
      isCompleted: todo.completed,
      createdAt: new Date(Date.now() - index * 86400000).toISOString(),
    }));
  } catch {
    return fallbackDescriptions.map((description, index) => ({
      id: `fallback-${index + 1}`,
      title: [
        "Review interview task",
        "Prepare talking points",
        "Test the mobile flow",
        "Capture a short demo",
        "Polish the final README",
      ][index],
      description,
      isCompleted: index % 2 === 0,
      createdAt: new Date(Date.now() - index * 86400000).toISOString(),
    }));
  }
}
