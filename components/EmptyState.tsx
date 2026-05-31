import useTheme from "@/app/hooks/useTheme";
import { createHomeStyles } from "@/assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";

const EmptyState = () => {
  const { colors } = useTheme();

  const homeStyles = createHomeStyles(colors);

  return (
    <View style={homeStyles.emptyContainer}>
      <LinearGradient
        colors={colors.gradients.empty}
        style={homeStyles.emptyIconContainer}
      >
        <Ionicons name="trail-sign-outline" size={58} color={colors.textMuted} />
      </LinearGradient>
      <Text style={homeStyles.emptyText}>The board is clear</Text>
      <Text style={homeStyles.emptySubtext}>
        Add a task above and give your day a direction.
      </Text>
    </View>
  );
};
export default EmptyState;
