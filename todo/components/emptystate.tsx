import { createHomeStyles } from "@/assets/styles/home.styles";
import { Ionicons } from "@expo/vector-icons";
import  useTheme  from "@/hooks/usetheme";
import { LinearGradient } from "expo-linear-gradient";
import { View,Text } from "react-native";

export const EmptyState=()=>{
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    return(
        <View style={homeStyles.emptyContainer}>
            <LinearGradient colors={colors.gradients.empty} style={homeStyles.emptyIconContainer}>
                <Ionicons name="infinite" size={48} color={colors.textMuted} />
            </LinearGradient>
            <Text style={homeStyles.emptyText}>No todos yet!</Text>
            <Text style={homeStyles.emptySubtext}>Add some to get started.</Text>
        </View>
    )
}   