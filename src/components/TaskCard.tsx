import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "@/types/task";
import { theme } from "@/theme";

type TaskCardProps = {
  task: Task;
  onPress: () => void;
  onToggle: () => void;
  onDelete: () => void;
};

export function TaskCard({ task, onPress, onToggle, onDelete }: TaskCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.headerRow}>
        <View style={[styles.statusDot, task.isCompleted ? styles.completedDot : styles.pendingDot]} />
        <View style={styles.headerText}>
          <Text style={styles.title}>{task.title}</Text>
          <Text style={styles.date}>{new Date(task.createdAt).toLocaleDateString()}</Text>
        </View>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {task.description}
      </Text>

      <View style={styles.footerRow}>
        <Text style={[styles.status, task.isCompleted ? styles.completedStatus : styles.pendingStatus]}>
          {task.isCompleted ? "Completed" : "Pending"}
        </Text>

        <View style={styles.actions}>
          <Pressable onPress={onToggle} style={({ pressed }) => [styles.actionButton, pressed && styles.pressedAction]}>
            <Text style={styles.actionText}>{task.isCompleted ? "Undo" : "Done"}</Text>
          </Pressable>
          <Pressable onPress={onDelete} style={({ pressed }) => [styles.deleteButton, pressed && styles.pressedAction]}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  pressed: {
    opacity: 0.92,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: theme.spacing.sm,
  },
  statusDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginTop: 4,
  },
  completedDot: {
    backgroundColor: theme.colors.success,
  },
  pendingDot: {
    backgroundColor: theme.colors.primary,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: theme.colors.text,
    marginBottom: 4,
  },
  date: {
    color: theme.colors.muted,
    fontSize: 12,
  },
  description: {
    color: theme.colors.muted,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    flexWrap: "wrap",
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    fontWeight: "700",
    overflow: "hidden",
  },
  completedStatus: {
    backgroundColor: "#D7F0E4",
    color: theme.colors.success,
  },
  pendingStatus: {
    backgroundColor: "#F5E2D9",
    color: theme.colors.primaryDark,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: theme.colors.surfaceAlt,
    borderRadius: 12,
  },
  actionText: {
    color: theme.colors.text,
    fontWeight: "700",
  },
  deleteButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: "#F5E3E3",
    borderRadius: 12,
  },
  deleteText: {
    color: theme.colors.danger,
    fontWeight: "700",
  },
  pressedAction: {
    opacity: 0.8,
  },
});
