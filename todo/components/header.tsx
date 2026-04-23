import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/usetheme";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";


export const Header=()=>{
    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const todos=useQuery(api.todo.getTodos);
    const completedcount=todos?.filter(todo=>todo.isCompleted).length||0;
    const totalcount=todos?.length||0;
    const progresspercentage=totalcount>0?Math.round((completedcount/totalcount)*100):0;
    return(
        <View style={homeStyles.header}>
            <View style={homeStyles.titleContainer}>
                <LinearGradient colors={colors.gradients.primary} style={homeStyles.iconContainer}>
                    <Ionicons name="flash-outline" size={20} color={colors.text} />
                </LinearGradient>
                <View>
                    <Text style={homeStyles.title}>today&apos;s todos   </Text>
                    <Text style={homeStyles.subtitle}>{completedcount} of {totalcount} completed</Text>
                </View>
            </View>
            
            <View style={homeStyles.progressContainer}>
                <View style={homeStyles.progressBarContainer}>
                    <View style={homeStyles.progressBar}>
                        <LinearGradient colors={colors.gradients.success}
                         style={[homeStyles.progressFill,{width:`${progresspercentage}%`}]}>
                        </LinearGradient>
                    </View>
                    <Text style={homeStyles.progressText}>{progresspercentage}%</Text>
                </View>

            </View>
        </View>
    )
}