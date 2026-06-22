import { useMemo, useState } from "react";
import { Alert, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { EmptyState } from "@/components/EmptyState";
import { FilterChips } from "@/components/FilterChips";
import { TaskCard } from "@/components/TaskCard";
import { TextField } from "@/components/TextField";
import { useTasks } from "@/context/TasksContext";
import { RootStackParamList } from "@/navigation/types";
import { theme } from "@/theme";
import { Task, TaskFilter } from "@/types/task";

type Props = NativeStackScreenProps<RootStackParamList, "TaskList">;

export function TaskListScreen({ navigation }: Props) {
  const { tasks, toggleTask, deleteTask, isLoading } = useTasks();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<TaskFilter>("all");

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tasks
      .filter((task) => {
        const matchesSearch = query.length === 0 || task.title.toLowerCase().includes(query);
        const matchesFilter =
          filter === "all" || (filter === "completed" ? task.isCompleted : !task.isCompleted);

        return matchesSearch && matchesFilter;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [filter, search, tasks]);

  const confirmDelete = (task: Task) => {
    Alert.alert("Delete task", `Remove \"${task.title}\" from your list?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteTask(task.id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <View style={styles.hero}>
              <Text style={styles.kicker}>Personal task tracker</Text>
              <Text style={styles.title}>Stay on top of the small things.</Text>
              <Text style={styles.subtitle}>
                Manage tasks, filter by status, search by title, and keep everything saved locally.
              </Text>
            </View>

            <TextField
              label="Search tasks"
              value={search}
              onChangeText={setSearch}
              placeholder="Type a task title"
              autoCapitalize="none"
              returnKeyType="search"
            />

            <FilterChips value={filter} onChange={setFilter} />

            <View style={styles.toolbar}>
              <Text style={styles.sectionLabel}>{filteredTasks.length} task(s)</Text>
              <Pressable onPress={() => navigation.navigate("AddTask")} style={styles.addButton}>
                <Text style={styles.addButtonText}>Add task</Text>
              </Pressable>
            </View>
          </View>
        }
        ListEmptyComponent={
          isLoading ? (
            <EmptyState title="Loading tasks" description="Fetching starter data and reading local tasks." />
          ) : (
            <EmptyState
              title={search || filter !== "all" ? "No matching tasks" : "No tasks yet"}
              description={
                search || filter !== "all"
                  ? "Try a different title or clear the status filter."
                  : "Create your first task to get started."
              }
            />
          )
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate("TaskDetails", { taskId: item.id })}
            onToggle={() => toggleTask(item.id)}
            onDelete={() => confirmDelete(item)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  hero: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  kicker: {
    color: theme.colors.primaryDark,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
    fontSize: 12,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    color: theme.colors.text,
    fontWeight: "900",
    marginBottom: 10,
  },
  subtitle: {
    color: theme.colors.muted,
    lineHeight: 22,
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: theme.spacing.md,
    gap: 12,
  },
  sectionLabel: {
    color: theme.colors.muted,
    fontWeight: "700",
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 14,
  },
  addButtonText: {
    color: "white",
    fontWeight: "800",
  },
});
