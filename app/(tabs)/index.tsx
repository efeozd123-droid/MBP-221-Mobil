import { useEffect, useState } from "react";
import { Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";
import { questions, QUESTION_TIME, MAX_SCORE } from "@/data/questions";
import { OptionIndex, OptionStatus } from "@/types/quiz";
import QuizHeader from "@/components/QuizHeader";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import OptionButton from "@/components/OptionButton";
import PrimaryButton from "@/components/PrimaryButton";
import ResultScreen from "@/components/ResultScreen";

const LETTERS = ["A", "B", "C", "D"] as const;

export default function Index() {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  // ---------- STATE ----------
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<OptionIndex | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];
  const isTimeUp = timeLeft === 0;
  // Şık seçildiyse veya süre dolduysa soru kilitlenir
  const isLocked = selectedIndex !== null || isTimeUp;
  const isLastQuestion = currentIndex === questions.length - 1;
  const progress = (currentIndex + 1) / questions.length;

  // ---------- GERİ SAYIM (useEffect + setInterval) ----------
  useEffect(() => {
    if (isLocked || isFinished) return; // cevap verildiyse sayaç durur

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval); // temizlik
  }, [isLocked, isFinished]);

  // ---------- OLAYLAR ----------
  const handleSelect = (index: OptionIndex) => {
    if (isLocked) return; // ikinci seçimi engelle

    setSelectedIndex(index);
    if (index === currentQuestion.correctAnswer) {
      setScore((prev) => prev + currentQuestion.points);
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!isLocked) return;

    if (isLastQuestion) {
      setIsFinished(true);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
    setTimeLeft(QUESTION_TIME);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setCorrectCount(0);
    setTimeLeft(QUESTION_TIME);
    setIsFinished(false);
  };

  const getOptionStatus = (index: OptionIndex): OptionStatus => {
    if (!isLocked) return "default";
    if (index === currentQuestion.correctAnswer) return "correct";
    if (index === selectedIndex) return "wrong";
    return "disabled";
  };

  const renderFeedback = () => {
    if (!isLocked) return null;

    if (selectedIndex === currentQuestion.correctAnswer) {
      return (
        <Text style={[homeStyles.feedback, { color: colors.success }]}>
          ✅ Doğru! +{currentQuestion.points} puan
        </Text>
      );
    }
    const correctLetter = LETTERS[currentQuestion.correctAnswer];
    return (
      <Text style={[homeStyles.feedback, { color: colors.danger }]}>
        {isTimeUp && selectedIndex === null ? "⏰ Süre doldu!" : "❌ Yanlış!"} Doğru cevap:{" "}
        {correctLetter}
      </Text>
    );
  };

  // ---------- EKRAN ----------
  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
      <SafeAreaView style={homeStyles.safeArea} edges={["top"]}>
        {isFinished ? (
          <ResultScreen
            score={score}
            maxScore={MAX_SCORE}
            correctCount={correctCount}
            wrongCount={questions.length - correctCount}
            totalQuestions={questions.length}
            onRestart={handleRestart}
          />
        ) : (
          <ScrollView contentContainerStyle={homeStyles.scrollContent}>
            <QuizHeader
              current={currentIndex + 1}
              total={questions.length}
              score={score}
              timeLeft={timeLeft}
            />
            <ProgressBar progress={progress} />

            <QuestionCard question={currentQuestion.question} />

            <View style={homeStyles.options}>
              {currentQuestion.options.map((option, i) => {
                const index = i as OptionIndex;
                return (
                  <OptionButton
                    key={index}
                    letter={LETTERS[index]}
                    text={option}
                    status={getOptionStatus(index)}
                    disabled={isLocked}
                    onPress={() => handleSelect(index)}
                  />
                );
              })}
            </View>

            {renderFeedback()}

            <PrimaryButton
              title={isLastQuestion ? "SONUCU GÖR" : "SONRAKİ SORU"}
              icon="arrow-forward"
              disabled={!isLocked}
              onPress={handleNext}
            />
          </ScrollView>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}
