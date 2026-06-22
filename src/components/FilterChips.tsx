import { Pressable, StyleSheet, Text, View } from "react-native";
import { TaskFilter } from "@/types/task";
import { theme } from "@/theme";

type FilterChipsProps = {
  value: TaskFilter;
  onChange: (filter: TaskFilter) => void;
};

const filters: Array<{ label: string; value: TaskFilter }> = [
  { label: "All", value: "all" },
  { label: "Active", value: "pending" },
  { label: "Completed", value: "completed" },
];

export function FilterChips({ value, onChange }: FilterChipsProps) {
  return (
    <View style={styles.row}>
      {filters.map((filter) => {
        const active = value === filter.value;

        return (
          <Pressable
            key={filter.value}
            onPress={() => onChange(filter.value)}
            style={({ pressed }) => [styles.chip, active && styles.activeChip, pressed && styles.pressed]}
          >
            <Text style={[styles.label, active && styles.activeLabel]}>{filter.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 10,
    marginBottom: theme.spacing.md,
    flexWrap: "wrap",
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  activeChip: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  label: {
    color: theme.colors.text,
    fontWeight: "600",
  },
  activeLabel: {
    color: "white",
  },
  pressed: {
    opacity: 0.85,
  },
});
