import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { EmptyState } from "@/components/EmptyState";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useTasks } from "@/context/TasksContext";
import { RootStackParamList } from "@/navigation/types";
import { theme } from "@/theme";

type Props = NativeStackScreenProps<RootStackParamList, "TaskDetails">;

export function TaskDetailsScreen({ navigation, route }: Props) {
  const { getTaskById, toggleTask, deleteTask } = useTasks();
  const task = getTaskById(route.params.taskId);

  if (!task) {
    return (
      <EmptyState
        title="Task not found"
        description="The task may have been deleted. Return to the list to continue."
      />
    );
  }

  const handleDelete = () => {
    Alert.alert("Delete task", `Remove \"${task.title}\"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.title}>{task.title}</Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.body}>{task.description}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.label}>Status</Text>
            <Text style={[styles.status, task.isCompleted ? styles.completed : styles.pending]}>
              {task.isCompleted ? "Completed" : "Pending"}
            </Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.label}>Created</Text>
            <Text style={styles.body}>{new Date(task.createdAt).toLocaleString()}</Text>
          </View>
        </View>

        <PrimaryButton
          title={task.isCompleted ? "Mark as not completed" : "Mark as completed"}
          onPress={() => toggleTask(task.id)}
        />
        <PrimaryButton title="Delete task" variant="danger" onPress={handleDelete} style={styles.deleteButton} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: theme.spacing.md,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  label: {
    color: theme.colors.muted,
    fontWeight: "700",
    textTransform: "uppercase",
    fontSize: 12,
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    lineHeight: 34,
    color: theme.colors.text,
    fontWeight: "900",
    marginBottom: theme.spacing.lg,
  },
  body: {
    color: theme.colors.text,
    lineHeight: 22,
    marginBottom: theme.spacing.lg,
  },
  metaRow: {
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  metaItem: {
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
  },
  status: {
    alignSelf: "flex-start",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    fontWeight: "800",
    overflow: "hidden",
  },
  completed: {
    backgroundColor: "#D7F0E4",
    color: theme.colors.success,
  },
  pending: {
    backgroundColor: "#F5E2D9",
    color: theme.colors.primaryDark,
  },
  deleteButton: {
    marginTop: 12,
  },
});
