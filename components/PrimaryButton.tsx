import { Text, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons, { IoniconsIconName } from "@react-native-vector-icons/ionicons";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";

interface PrimaryButtonProps {
  title: string;
  icon: IoniconsIconName;
  disabled?: boolean;
  onPress: () => void;
}

const PrimaryButton = ({ title, icon, disabled = false, onPress }: PrimaryButtonProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        homeStyles.buttonWrapper,
        disabled && homeStyles.buttonDisabled,
        pressed && { opacity: 0.85 },
      ]}
    >
      <LinearGradient
        colors={colors.gradients.button}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={homeStyles.button}
      >
        <Text style={homeStyles.buttonText}>{title}</Text>
        <Ionicons name={icon} size={22} color={colors.buttonText} />
      </LinearGradient>
    </Pressable>
  );
};

export default PrimaryButton;
