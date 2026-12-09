import { View, Text, ScrollView } from "react-native";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";
import PrimaryButton from "@/components/PrimaryButton";

interface ResultScreenProps {
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultScreen = ({
  score,
  maxScore,
  correctCount,
  wrongCount,
  totalQuestions,
  onRestart,
}: ResultScreenProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  const successRate = Math.round((correctCount / totalQuestions) * 100);

  let emoji = "📚";
  let message = "Biraz daha çalışmalısın, tekrar dene!";
  if (successRate === 100) {
    emoji = "🏆";
    message = "Mükemmel! Hepsini doğru bildin.";
  } else if (successRate >= 70) {
    emoji = "🎉";
    message = "Harika iş çıkardın!";
  } else if (successRate >= 40) {
    emoji = "👍";
    message = "Fena değil, biraz daha pratik!";
  }

  return (
    <ScrollView contentContainerStyle={homeStyles.resultContainer}>
      <Text style={homeStyles.resultEmoji}>{emoji}</Text>
      <Text style={homeStyles.resultTitle}>Quiz Tamamlandı!</Text>
      <Text style={homeStyles.resultMessage}>{message}</Text>

      <View style={homeStyles.resultCard}>
        <Text style={homeStyles.resultScoreLabel}>TOPLAM PUAN</Text>
        <Text style={homeStyles.resultScore}>
          {score}
          <Text style={homeStyles.resultMaxScore}> / {maxScore}</Text>
        </Text>

        <View style={homeStyles.statsRow}>
          <View style={[homeStyles.statBox, { backgroundColor: "#E3F9D8" }]}>
            <Text style={[homeStyles.statValue, { color: "#22A447" }]}>{correctCount}</Text>
            <Text style={homeStyles.statLabel}>Doğru</Text>
          </View>
          <View style={[homeStyles.statBox, { backgroundColor: "#FDE2E5" }]}>
            <Text style={[homeStyles.statValue, { color: "#E5384B" }]}>{wrongCount}</Text>
            <Text style={homeStyles.statLabel}>Yanlış</Text>
          </View>
          <View style={[homeStyles.statBox, { backgroundColor: "#FFF3B0" }]}>
            <Text style={[homeStyles.statValue, { color: "#111111" }]}>%{successRate}</Text>
            <Text style={homeStyles.statLabel}>Başarı</Text>
          </View>
        </View>
      </View>

      <PrimaryButton title="TEKRAR ÇÖZ" icon="refresh" onPress={onRestart} />
    </ScrollView>
  );
};

export default ResultScreen;
