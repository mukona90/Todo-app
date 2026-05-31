import { ColorScheme } from "@/app/hooks/useTheme";
import { StyleSheet } from "react-native";

export const createHomeStyles = (colors: ColorScheme) => {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      marginTop: 20,
      fontSize: 18,
      fontWeight: "500",
      color: colors.text,
    },
    header: {
      paddingHorizontal: 20,
      paddingTop: 24,
      paddingBottom: 18,
    },
    heroPanel: {
      borderRadius: 28,
      padding: 20,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 10,
      },
      shadowOpacity: 0.16,
      shadowRadius: 18,
      elevation: 8,
    },
    titleContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: 18,
    },
    iconContainer: {
      width: 54,
      height: 54,
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 14,
    },
    titleTextContainer: {
      flex: 1,
    },
    title: {
      fontSize: 30,
      fontWeight: "800",
      letterSpacing: 0,
      marginBottom: 4,
      color: colors.text,
    },
    subtitle: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.textMuted,
    },
    eyebrow: {
      alignSelf: "flex-start",
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 999,
      marginBottom: 10,
      overflow: "hidden",
      backgroundColor: colors.surfaceRaised,
      color: colors.primary,
      fontSize: 11,
      fontWeight: "800",
      textTransform: "uppercase",
    },
    progressContainer: {
      marginTop: 4,
    },
    progressBarContainer: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    progressBar: {
      flex: 1,
      height: 14,
      borderRadius: 999,
      overflow: "hidden",
      backgroundColor: colors.border,
    },
    progressFill: {
      height: "100%",
      borderRadius: 999,
    },
    progressText: {
      fontSize: 15,
      fontWeight: "800",
      minWidth: 42,
      textAlign: "right",
      color: colors.primary,
    },
    inputSection: {
      paddingHorizontal: 20,
      paddingBottom: 10,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderRadius: 18,
      paddingHorizontal: 18,
      paddingVertical: 15,
      fontSize: 16,
      maxHeight: 120,
      fontWeight: "600",
      backgroundColor: colors.backgrounds.input,
      borderColor: colors.border,
      color: colors.text,
    },
    inputFocused: {
      borderColor: colors.primary,
    },
    addButton: {
      width: 54,
      height: 54,
      borderRadius: 18,
      justifyContent: "center",
      alignItems: "center",
    },
    addButtonDisabled: {
      opacity: 0.5,
    },
    todoList: {
      flex: 1,
    },
    todoListContent: {
      paddingHorizontal: 20,
      paddingBottom: 100,
    },
    emptyListContainer: {
      flexGrow: 1,
      justifyContent: "center",
    },
    todoItemWrapper: {
      marginVertical: 8,
    },
    todoItem: {
      flexDirection: "row",
      alignItems: "flex-start",
      padding: 18,
      borderRadius: 22,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.shadow,
      shadowOffset: {
        width: 0,
        height: 8,
      },
      shadowOpacity: 0.12,
      shadowRadius: 14,
      elevation: 7,
    },
    taskIndex: {
      width: 30,
      height: 30,
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
      marginRight: 12,
      backgroundColor: colors.surfaceRaised,
    },
    taskIndexText: {
      fontSize: 12,
      fontWeight: "800",
      color: colors.primary,
    },
    checkbox: {
      marginRight: 14,
      marginTop: 2,
    },
    checkboxInner: {
      width: 30,
      height: 30,
      borderRadius: 10,
      borderWidth: 2,
      justifyContent: "center",
      alignItems: "center",
    },
    todoTextContainer: {
      flex: 1,
    },
    todoText: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: "700",
      marginBottom: 14,
      color: colors.text,
    },
    todoActions: {
      flexDirection: "row",
      gap: 12,
    },
    actionButton: {
      width: 38,
      height: 38,
      borderRadius: 13,
      justifyContent: "center",
      alignItems: "center",
    },
    editContainer: {
      flex: 1,
    },
    editInput: {
      borderWidth: 1,
      borderRadius: 16,
      paddingHorizontal: 16,
      paddingVertical: 12,
      fontSize: 17,
      fontWeight: "500",
      marginBottom: 16,
      backgroundColor: colors.backgrounds.editInput,
      borderColor: colors.primary,
      color: colors.text,
    },
    editButtons: {
      flexDirection: "row",
      gap: 12,
    },
    editButton: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 14,
    },
    editButtonText: {
      color: "#ffffff",
      fontSize: 14,
      fontWeight: "600",
    },
    emptyContainer: {
      alignItems: "center",
      justifyContent: "center",
      paddingVertical: 80,
    },
    emptyIconContainer: {
      width: 112,
      height: 112,
      borderRadius: 32,
      justifyContent: "center",
      alignItems: "center",
      marginBottom: 24,
    },
    emptyText: {
      fontSize: 24,
      fontWeight: "700",
      marginBottom: 8,
      color: colors.text,
    },
    emptySubtext: {
      fontSize: 17,
      textAlign: "center",
      paddingHorizontal: 40,
      lineHeight: 24,
      color: colors.textMuted,
    },
  });

  return styles;
};
