import { View, Text } from "react-native";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";

interface QuestionCardProps {
  question: string;
}

const QuestionCard = ({ question }: QuestionCardProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  return (
    <View style={homeStyles.questionCard}>
      <Text style={homeStyles.star}>⭐</Text>
      <Text style={homeStyles.questionText}>{question}</Text>
    </View>
  );
};

export default QuestionCard;
