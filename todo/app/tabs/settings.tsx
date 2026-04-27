import useTheme from "@/hooks/usetheme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Text} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const {colors} = useTheme();
  return (
    <SafeAreaView>
      <LinearGradient colors={colors.gradients.primary}>
        <Ionicons name="settings" size={24} color={colors.text} />
      </LinearGradient>
      <Text>Settings</Text>
    </SafeAreaView>
  );
}

export default Settings