import { createSettingsStyles } from "@/assets/styles/settings.styles";
import DangerZone from "@/components/DangerZone";
import Preferences from "@/components/Preferences";
import ProgressStats from "@/components/ProgressStats";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useTheme from "../hooks/useTheme";
const SettingsScreen = () => {
  const { colors } = useTheme();

  const settingStyles = createSettingsStyles(colors);

  return (
    <LinearGradient
      colors={colors.gradients.background}
      style={settingStyles.container}
    >
      <SafeAreaView style={settingStyles.safeArea}>
        <View style={settingStyles.header}>
          <LinearGradient
            colors={colors.gradients.surface}
            style={settingStyles.headerPanel}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={settingStyles.titleContainer}>
              <LinearGradient
                colors={colors.gradients.accent}
                style={settingStyles.iconContainer}
              >
                <Ionicons name="options" size={28} color="#ffffff" />
              </LinearGradient>
              <View style={settingStyles.titleTextContainer}>
                <Text style={settingStyles.title}>Control Room</Text>
                <Text style={settingStyles.subtitle}>
                  Preferences, progress, and reset tools
                </Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        <ScrollView
          style={settingStyles.scrollView}
          contentContainerStyle={settingStyles.content}
          showsVerticalScrollIndicator={false}
        >
          <ProgressStats />

          {/*Preferences Section*/}
          <Preferences />

          <DangerZone />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};
export default SettingsScreen;
