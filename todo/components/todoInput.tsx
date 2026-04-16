import { createHomeStyles } from "@/assets/styles/home.styles";
import { api } from "@/convex/_generated/api";
import useTheme from "@/hooks/usetheme";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
import { LinearGradient } from "expo-linear-gradient";
import { use, useState } from "react";
import { View,Text, TextInput, TouchableOpacity, Alert } from "react-native"

export const TodoInput=()=>{

    const {colors} = useTheme();
    const homeStyles = createHomeStyles(colors);
    const [todo,setTodo]=useState("");
    const addTodo=useMutation(api.todo.addTodo);
    const handletodo=async()=>{
        if(todo.trim()){
        try{
            
                await addTodo({ text:todo.trim() });
                setTodo("");
            }
         catch (error) {
            Alert.alert("Error", "Failed to add todo. Please try again.");
        }}
    };
    return(
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                    style={homeStyles.input}
                    placeholder="Add a new todo..."
                    value={todo}
                    onChangeText={setTodo}
                    placeholderTextColor={colors.textMuted}
                    onSubmitEditing={handletodo}
                />
                </View>
                <TouchableOpacity onPress={handletodo} activeOpacity={0.8} disabled={!todo.trim()}>
                    <LinearGradient 
                    colors={todo.trim()?colors.gradients.primary : colors.gradients.muted}
                    style={[homeStyles.addButton,!todo.trim()&&homeStyles.addButtonDisabled]}
                    >
                    <Ionicons name="add" size={20} color={colors.text} />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
    )
}