import { View, Text, Pressable } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";
import { OptionStatus } from "@/types/quiz";

interface OptionButtonProps {
  letter: string; // A, B, C, D
  text: string;
  status: OptionStatus;
  disabled: boolean;
  onPress: () => void;
}

const OptionButton = ({ letter, text, status, disabled, onPress }: OptionButtonProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        homeStyles.option,
        status === "correct" && homeStyles.optionCorrect,
        status === "wrong" && homeStyles.optionWrong,
        status === "disabled" && homeStyles.optionDisabled,
        pressed && !disabled && homeStyles.optionPressed,
      ]}
    >
      <View style={homeStyles.optionLetterCircle}>
        <Text
          style={[
            homeStyles.optionLetter,
            status === "correct" && { color: colors.success },
            status === "wrong" && { color: colors.danger },
          ]}
        >
          {letter})
        </Text>
      </View>

      <Text style={homeStyles.optionText}>{text}</Text>

      {status === "correct" && (
        <Ionicons name="checkmark-circle" size={28} color={colors.success} />
      )}
      {status === "wrong" && <Ionicons name="close-circle" size={28} color={colors.danger} />}
    </Pressable>
  );
};

export default OptionButton;
