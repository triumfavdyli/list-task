import { StatusBar } from "expo-status-bar";
import { TasksProvider } from "@/context/TasksContext";
import { AppNavigator } from "@/navigation/AppNavigator";

export default function App() {
  return (
    <TasksProvider>
      <StatusBar style="dark" />
      <AppNavigator />
    </TasksProvider>
  );
}
