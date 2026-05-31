import useTheme from "@/app/hooks/useTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

const Header = () => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);

  const todos = useQuery(api.todos.getTodos);

  const completedCount = todos
    ? todos.filter((todo) => todo.isCompleted).length
    : 0;
  const totalCount = todos ? todos.length : 0;
  const progressPercentage =
    totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <View style={homeStyles.header}>
      <LinearGradient
        colors={colors.gradients.surface}
        style={homeStyles.heroPanel}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={homeStyles.eyebrow}>Focus board</Text>
        <View style={homeStyles.titleContainer}>
          <LinearGradient
            colors={colors.gradients.primary}
            style={homeStyles.iconContainer}
          >
            <Ionicons name="sparkles-outline" size={27} color="#ffffff" />
          </LinearGradient>

          <View style={homeStyles.titleTextContainer}>
            <Text style={homeStyles.title}>Today&apos;s Tasks</Text>
            <Text style={homeStyles.subtitle}>
              {completedCount} of {totalCount} completed
            </Text>
          </View>
        </View>

        <View style={homeStyles.progressContainer}>
          <View style={homeStyles.progressBarContainer}>
            <View style={homeStyles.progressBar}>
              <LinearGradient
                colors={colors.gradients.primary}
                style={[
                  homeStyles.progressFill,
                  { width: `${progressPercentage}%` },
                ]}
              />
            </View>
            <Text style={homeStyles.progressText}>
              {Math.round(progressPercentage)}%
            </Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
};

export default Header;
