import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import useTheme from "@/hooks/useTheme";
import { createHomeStyles } from "@/styles/home.styles";

interface ProgressBarProps {
  progress: number; // 0 ile 1 arası
}

const ProgressBar = ({ progress }: ProgressBarProps) => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const percent = Math.round(progress * 100);

  return (
    <View style={homeStyles.progressTrack}>
      <LinearGradient
        colors={colors.gradients.progress}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[homeStyles.progressFill, { width: `${percent}%` }]}
      >
        <Text style={homeStyles.progressText}>{percent}%</Text>
      </LinearGradient>
    </View>
  );
};

export default ProgressBar;
