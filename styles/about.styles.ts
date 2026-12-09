import { StyleSheet } from "react-native";
import { ColorScheme } from "@/hooks/useTheme";

export const createAboutStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 24,
    },
    title: {
      fontSize: 30,
      fontWeight: "800",
      color: colors.text,
      marginBottom: 24,
    },
    logo: {
      fontSize: 64,
      textAlign: "center",
    },
    appName: {
      fontSize: 26,
      fontWeight: "800",
      color: colors.text,
      textAlign: "center",
      marginTop: 4,
    },
    version: {
      fontSize: 14,
      color: colors.textMuted,
      textAlign: "center",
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
      marginBottom: 10,
    },
    paragraph: {
      fontSize: 15,
      lineHeight: 22,
      color: colors.textMuted,
    },
    techRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingVertical: 6,
    },
    techText: {
      fontSize: 15,
      color: colors.text,
    },
  });
};
