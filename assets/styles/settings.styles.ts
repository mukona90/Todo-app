import { ColorScheme } from "@/app/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createSettingsStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 24,
      paddingBottom: 18,
    },
    headerPanel: {
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.14,
      shadowRadius: 18,
      elevation: 8,
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    titleTextContainer: {
      flex: 1,
    },
    iconContainer: {
      width: 54,
      height: 54,
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    title: {
      fontSize: 30,
      fontWeight: "800",
      letterSpacing: 0,
      color: colors.text,
    },
    subtitle: {
      fontSize: 14,
      fontWeight: "700",
      color: colors.textMuted,
      marginTop: 4,
    },
    scrollView: {
      flex: 1,
    },
    content: {
      paddingHorizontal: 20,
      gap: 16,
      paddingBottom: 120,
    },
    section: {
      borderRadius: 24,
      padding: 20,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.1,
      shadowRadius: 14,
      elevation: 7,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "800",
      marginBottom: 16,
      letterSpacing: 0,
      color: colors.text,
    },
    sectionTitleDanger: {
      fontSize: 18,
      fontWeight: "800",
      marginBottom: 16,
      letterSpacing: 0,
      color: colors.danger,
    },
    statsContainer: {
      flexDirection: "row",
      gap: 10,
    },
    statCard: {
      flex: 1,
      minHeight: 116,
      justifyContent: "space-between",
      padding: 14,
      borderRadius: 18,
      borderTopWidth: 4,
      borderWidth: 1,
      borderColor: colors.border,
    },
    statIconContainer: {
      marginBottom: 8,
    },
    statIcon: {
      width: 34,
      height: 34,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
    },
    statInfo: {},
    statNumber: {
      fontSize: 26,
      fontWeight: "800",
      letterSpacing: 0,
      color: colors.text,
    },
    statLabel: {
      fontSize: 12,
      fontWeight: "800",
      marginTop: 2,
      color: colors.textMuted,
    },
    settingItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingVertical: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    settingLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    settingIcon: {
      width: 36,
      height: 36,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    settingText: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.text,
    },
    actionButton: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingVertical: 20,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    actionLeft: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
    },
    actionIcon: {
      width: 36,
      height: 36,
      borderRadius: 12,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 16,
    },
    actionText: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.text,
    },
    actionTextDanger: {
      fontSize: 17,
      fontWeight: "600",
      color: colors.danger,
    },
  });

  return styles;
};
