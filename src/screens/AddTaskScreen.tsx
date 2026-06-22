import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PrimaryButton } from "@/components/PrimaryButton";
import { TextField } from "@/components/TextField";
import { useTasks } from "@/context/TasksContext";
import { RootStackParamList } from "@/navigation/types";
import { theme } from "@/theme";

type Props = NativeStackScreenProps<RootStackParamList, "AddTask">;

export function AddTaskScreen({ navigation }: Props) {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const handleSubmit = () => {
    const nextErrors: { title?: string; description?: string } = {};

    if (title.trim().length < 3) {
      nextErrors.title = "Title must be at least 3 characters.";
    }

    if (description.trim().length < 5) {
      nextErrors.description = "Description must be at least 5 characters.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    addTask({ title, description });
    Alert.alert("Task added", "Your task was saved locally on this device.");
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.heading}>Create a new task</Text>
          <Text style={styles.helper}>
            Keep it short and clear. This form validates the title and description before saving.
          </Text>

          <TextField
            label="Title"
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Prepare interview demo"
            error={errors.title}
          />

          <TextField
            label="Description"
            value={description}
            onChangeText={setDescription}
            placeholder="Add a short note about the task"
            error={errors.description}
            multiline
            numberOfLines={4}
            style={styles.multiline}
          />

          <PrimaryButton title="Save task" onPress={handleSubmit} />
          <PrimaryButton title="Cancel" variant="secondary" onPress={() => navigation.goBack()} style={styles.cancelButton} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.md,
    flexGrow: 1,
    justifyContent: "center",
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  heading: {
    fontSize: 24,
    fontWeight: "900",
    color: theme.colors.text,
    marginBottom: 10,
  },
  helper: {
    color: theme.colors.muted,
    lineHeight: 22,
    marginBottom: theme.spacing.lg,
  },
  multiline: {
    minHeight: 110,
    textAlignVertical: "top",
  },
  cancelButton: {
    marginTop: 10,
  },
});
