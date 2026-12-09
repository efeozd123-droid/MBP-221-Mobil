import { StyleSheet } from "react-native";
import { ColorScheme } from "@/hooks/useTheme";

export const createHomeStyles = (colors: ColorScheme) => {
  return StyleSheet.create({
    container: {
      flex: 1,
    },
    safeArea: {
      flex: 1,
    },
    scrollContent: {
      flexGrow: 1,
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 24,
    },

    // ---------- Header ----------
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 12,
    },
    questionCounter: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.text,
      letterSpacing: 0.5,
    },
    questionTotal: {
      fontWeight: "400",
      color: colors.textMuted,
    },
    headerRight: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
    },
    timerBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 999,
      borderWidth: 2,
      borderColor: colors.warning,
    },
    timerText: {
      fontSize: 15,
      fontWeight: "700",
      color: colors.warning,
    },
    timerDanger: {
      color: colors.danger,
      borderColor: colors.danger,
    },
    scoreLabel: {
      fontSize: 16,
      color: colors.text,
    },
    scoreValue: {
      fontWeight: "800",
      color: colors.success,
    },

    // ---------- Progress Bar ----------
    progressTrack: {
      height: 26,
      borderRadius: 13,
      backgroundColor: colors.progressTrack,
      overflow: "hidden",
      marginBottom: 28,
    },
    progressFill: {
      height: "100%",
      minWidth: 52,
      borderRadius: 13,
      alignItems: "flex-end",
      justifyContent: "center",
      paddingRight: 10,
    },
    progressText: {
      fontSize: 12,
      fontWeight: "800",
      color: "#111111",
    },

    // ---------- Soru Kartı ----------
    questionCard: {
      backgroundColor: colors.card,
      borderRadius: 22,
      paddingVertical: 36,
      paddingHorizontal: 20,
      marginBottom: 24,
      minHeight: 150,
      justifyContent: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 8,
    },
    questionText: {
      fontSize: 23,
      fontWeight: "700",
      color: colors.cardText,
      textAlign: "center",
      lineHeight: 31,
    },
    star: {
      position: "absolute",
      top: -18,
      right: 14,
      fontSize: 38,
    },

    // ---------- Şıklar ----------
    options: {
      gap: 12,
    },
    option: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.option,
      borderWidth: 2,
      borderColor: colors.optionBorder,
      borderRadius: 30,
      paddingVertical: 8,
      paddingLeft: 8,
      paddingRight: 16,
      minHeight: 58,
    },
    optionCorrect: {
      borderColor: colors.success,
      backgroundColor: colors.optionCorrectBg,
      borderWidth: 3,
      shadowColor: colors.success,
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0.7,
      shadowRadius: 10,
      elevation: 6,
    },
    optionWrong: {
      borderColor: colors.danger,
      backgroundColor: colors.optionWrongBg,
      borderWidth: 3,
    },
    optionDisabled: {
      borderColor: colors.border,
      opacity: 0.6,
    },
    optionPressed: {
      opacity: 0.8,
      transform: [{ scale: 0.98 }],
    },
    optionLetterCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: colors.optionLetterBg,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
    },
    optionLetter: {
      fontSize: 17,
      fontWeight: "700",
      color: colors.optionLetter,
    },
    optionText: {
      flex: 1,
      fontSize: 18,
      fontWeight: "500",
      color: colors.text,
    },

    // ---------- Geri Bildirim ----------
    feedback: {
      textAlign: "center",
      fontSize: 16,
      fontWeight: "700",
      marginTop: 18,
      minHeight: 22,
    },

    // ---------- Buton ----------
    buttonWrapper: {
      marginTop: 18,
      borderRadius: 30,
      shadowColor: "#FFC300",
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.4,
      shadowRadius: 12,
      elevation: 6,
    },
    buttonDisabled: {
      opacity: 0.4,
    },
    button: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 17,
      borderRadius: 30,
    },
    buttonText: {
      color: colors.buttonText,
      fontSize: 17,
      fontWeight: "800",
      letterSpacing: 1,
    },

    // ---------- Sonuç Ekranı ----------
    resultContainer: {
      flexGrow: 1,
      justifyContent: "center",
      paddingHorizontal: 20,
      paddingVertical: 24,
    },
    resultEmoji: {
      fontSize: 72,
      textAlign: "center",
    },
    resultTitle: {
      fontSize: 28,
      fontWeight: "800",
      color: colors.text,
      textAlign: "center",
      marginTop: 8,
    },
    resultMessage: {
      fontSize: 16,
      color: colors.textMuted,
      textAlign: "center",
      marginTop: 6,
      marginBottom: 24,
    },
    resultCard: {
      backgroundColor: colors.card,
      borderRadius: 22,
      padding: 24,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.25,
      shadowRadius: 16,
      elevation: 8,
    },
    resultScoreLabel: {
      fontSize: 15,
      fontWeight: "600",
      color: "#6B6B6B",
      letterSpacing: 1,
    },
    resultScore: {
      fontSize: 56,
      fontWeight: "900",
      color: colors.cardText,
      marginVertical: 4,
    },
    resultMaxScore: {
      fontSize: 22,
      fontWeight: "600",
      color: "#A0A0A0",
    },
    statsRow: {
      flexDirection: "row",
      gap: 10,
      marginTop: 20,
      width: "100%",
    },
    statBox: {
      flex: 1,
      borderRadius: 16,
      paddingVertical: 14,
      alignItems: "center",
    },
    statValue: {
      fontSize: 24,
      fontWeight: "800",
    },
    statLabel: {
      fontSize: 13,
      fontWeight: "600",
      color: "#6B6B6B",
      marginTop: 2,
    },
  });
};
