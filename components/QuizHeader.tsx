import { View, Text } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";

interface QuizHeaderProps {
  current: number; // 1'den başlar
  total: number;
  score: number;
  timeLeft: number;
}

const QuizHeader = ({ current, total, score, timeLeft }: QuizHeaderProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const isDanger = timeLeft <= 5;

  return (
    <View style={homeStyles.header}>
      <Text style={homeStyles.questionCounter}>
        SORU {current} <Text style={homeStyles.questionTotal}>/ {total}</Text>
      </Text>

      <View style={homeStyles.headerRight}>
        <View style={[homeStyles.timerBox, isDanger && homeStyles.timerDanger]}>
          <Ionicons
            name="timer-outline"
            size={16}
            color={isDanger ? colors.danger : colors.warning}
          />
          <Text style={[homeStyles.timerText, isDanger && homeStyles.timerDanger]}>
            {timeLeft}s
          </Text>
        </View>

        <Text style={homeStyles.scoreLabel}>
          Puan: <Text style={homeStyles.scoreValue}>{score}</Text>
        </Text>
      </View>
    </View>
  );
};

export default QuizHeader;
