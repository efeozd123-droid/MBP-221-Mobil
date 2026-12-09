import { StyleSheet } from "react-native";
import { ColorScheme } from "@/hooks/useTheme";

export const createSettingsStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
      paddingHorizontal: 20,
      paddingTop: 12,
    },
    title: {
      fontSize: 30,
      fontWeight: "800",
      color: colors.text,
      marginBottom: 24,
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 18,
      marginBottom: 16,
    },
    cardTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 12,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: 8,
    },
    iconCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.optionLetterBg,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
    },
    rowText: {
      flex: 1,
      fontSize: 16,
      fontWeight: "600",
      color: colors.text,
    },
    rowValue: {
      fontSize: 16,
      fontWeight: "700",
      color: colors.primary,
    },
  });
};
