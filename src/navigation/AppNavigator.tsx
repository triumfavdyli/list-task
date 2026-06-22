import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TaskDetailsScreen } from "@/screens/TaskDetailsScreen";
import { TaskListScreen } from "@/screens/TaskListScreen";
import { AddTaskScreen } from "@/screens/AddTaskScreen";
import { theme } from "@/theme";
import { RootStackParamList } from "@/navigation/types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: theme.colors.background,
    card: theme.colors.surface,
    border: theme.colors.border,
    text: theme.colors.text,
    primary: theme.colors.primary,
  },
};

export function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.surface,
          },
          headerShadowVisible: false,
          headerTitleStyle: {
            color: theme.colors.text,
            fontWeight: "700",
          },
          headerTintColor: theme.colors.primaryDark,
          contentStyle: {
            backgroundColor: theme.colors.background,
          },
        }}
      >
        <Stack.Screen name="TaskList" component={TaskListScreen} options={{ title: "My Tasks" }} />
        <Stack.Screen name="AddTask" component={AddTaskScreen} options={{ title: "Add Task" }} />
        <Stack.Screen
          name="TaskDetails"
          component={TaskDetailsScreen}
          options={{ title: "Task Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
