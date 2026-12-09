import { View, Text, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons, { IoniconsIconName } from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import { createAboutStyles } from "@/styles/about.styles";

const TECHNOLOGIES: { icon: IoniconsIconName; label: string }[] = [
  { icon: "logo-react", label: "React Native + Expo Router" },
  { icon: "code-slash", label: "TypeScript (interface ile tip güvenliği)" },
  { icon: "git-branch-outline", label: "useState & useEffect ile durum yönetimi" },
  { icon: "document-text-outline", label: "Yerel veri seti (questions.ts)" },
];

const About = () => {
  const { colors } = useTheme();
  const aboutStyles = createAboutStyles(colors);

  return (
    <LinearGradient colors={colors.gradients.background} style={aboutStyles.container}>
      <SafeAreaView style={aboutStyles.safeArea} edges={["top"]}>
        <ScrollView contentContainerStyle={aboutStyles.scrollContent}>
          <Text style={aboutStyles.title}>Hakkında</Text>

          <Text style={aboutStyles.logo}>🧠</Text>
          <Text style={aboutStyles.appName}>Mini Quiz</Text>
          <Text style={aboutStyles.version}>Sürüm 1.0.0</Text>

          <View style={aboutStyles.card}>
            <Text style={aboutStyles.cardTitle}>Uygulama</Text>
            <Text style={aboutStyles.paragraph}>
              Herhangi bir veritabanı veya backend kullanmadan, tamamen yerel state ile çalışan
              interaktif bir bilgi yarışması. Her soru için 15 saniyen var; doğru cevaplar soru
              puanı kadar skoruna eklenir.
            </Text>
          </View>

          <View style={aboutStyles.card}>
            <Text style={aboutStyles.cardTitle}>Kullanılan Teknolojiler</Text>
            {TECHNOLOGIES.map((tech) => (
              <View key={tech.label} style={aboutStyles.techRow}>
                <Ionicons name={tech.icon} size={20} color={colors.primary} />
                <Text style={aboutStyles.techText}>{tech.label}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default About;
