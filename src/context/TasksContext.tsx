import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { loadStarterTasks } from "@/data/starterTasks";
import { Task } from "@/types/task";

type TasksContextValue = {
  tasks: Task[];
  isLoading: boolean;
  addTask: (task: Omit<Task, "id" | "createdAt" | "isCompleted">) => void;
  toggleTask: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  getTaskById: (taskId: string) => Task | undefined;
};

const STORAGE_KEY = "task-list-app:v1";

const TasksContext = createContext<TasksContextValue | undefined>(undefined);

export function TasksProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrate() {
      try {
        const storedValue = await AsyncStorage.getItem(STORAGE_KEY);

        if (storedValue) {
          const parsed = JSON.parse(storedValue) as Task[];
          if (isMounted) {
            setTasks(parsed);
          }
        } else {
          const starterTasks = await loadStarterTasks();
          if (isMounted) {
            setTasks(starterTasks);
          }
        }
      } catch {
        const starterTasks = await loadStarterTasks();
        if (isMounted) {
          setTasks(starterTasks);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
          setHasHydrated(true);
        }
      }
    }

    hydrate();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)).catch(() => undefined);
  }, [hasHydrated, tasks]);

  const value = useMemo<TasksContextValue>(
    () => ({
      tasks,
      isLoading,
      addTask: ({ title, description }) => {
        const newTask: Task = {
          id: `${Date.now()}`,
          title: title.trim(),
          description: description.trim(),
          isCompleted: false,
          createdAt: new Date().toISOString(),
        };

        setTasks((currentTasks) => [newTask, ...currentTasks]);
      },
      toggleTask: (taskId) => {
        setTasks((currentTasks) =>
          currentTasks.map((task) =>
            task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task,
          ),
        );
      },
      deleteTask: (taskId) => {
        setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
      },
      getTaskById: (taskId) => tasks.find((task) => task.id === taskId),
    }),
    [isLoading, tasks],
  );

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error("useTasks must be used within a TasksProvider");
  }

  return context;
}
