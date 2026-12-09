import { View, Text, Switch } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import { createSettingsStyles } from "@/styles/settings.styles";
import { questions, QUESTION_TIME, MAX_SCORE } from "@/data/questions";

const Settings = () => {
  const { isDarkMode, toggleDarkMode, colors } = useTheme();
  const settingsStyles = createSettingsStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={settingsStyles.container}>
      <SafeAreaView style={settingsStyles.safeArea} edges={["top"]}>
        <Text style={settingsStyles.title}>Ayarlar</Text>

        <View style={settingsStyles.card}>
          <Text style={settingsStyles.cardTitle}>Görünüm</Text>
          <View style={settingsStyles.row}>
            <View style={settingsStyles.iconCircle}>
              <Ionicons name={isDarkMode ? "moon" : "sunny"} size={20} color={colors.primary} />
            </View>
            <Text style={settingsStyles.rowText}>Karanlık Mod</Text>
            <Switch
              value={isDarkMode}
              onValueChange={toggleDarkMode}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        <View style={settingsStyles.card}>
          <Text style={settingsStyles.cardTitle}>Quiz Bilgileri</Text>
          <View style={settingsStyles.row}>
            <View style={settingsStyles.iconCircle}>
              <Ionicons name="list" size={20} color={colors.primary} />
            </View>
            <Text style={settingsStyles.rowText}>Soru sayısı</Text>
            <Text style={settingsStyles.rowValue}>{questions.length}</Text>
          </View>
          <View style={settingsStyles.row}>
            <View style={settingsStyles.iconCircle}>
              <Ionicons name="timer-outline" size={20} color={colors.primary} />
            </View>
            <Text style={settingsStyles.rowText}>Soru başına süre</Text>
            <Text style={settingsStyles.rowValue}>{QUESTION_TIME} sn</Text>
          </View>
          <View style={settingsStyles.row}>
            <View style={settingsStyles.iconCircle}>
              <Ionicons name="trophy-outline" size={20} color={colors.primary} />
            </View>
            <Text style={settingsStyles.rowText}>En yüksek puan</Text>
            <Text style={settingsStyles.rowValue}>{MAX_SCORE}</Text>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default Settings;
