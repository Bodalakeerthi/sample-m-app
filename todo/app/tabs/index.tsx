import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/usetheme";
import { Text, StatusBar, FlatList, View, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Header } from "@/components/header";
import { TodoInput } from "@/components/todoInput";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { Doc, Id } from "@/convex/_generated/dataModel";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { EmptyState } from "@/components/emptystate";

type todo=Doc<"todo">;

export default function Index()
 {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const todos=useQuery(api.todo.getTodos);
  const toggleTodo=useMutation(api.todo.toggleTodo);
  const deleteTodo=useMutation(api.todo.deleteTodo);

  const renderTodoItem=({item}:{item:todo})=>{
    const handleToggleTodo=async(id:Id<"todo">)=>{
      try{
        await toggleTodo({id});
      }
      catch(error){
        Alert.alert("Failed to toggle todo:");     
      }
    }
    return(
      <View style={homeStyles.todoItemWrapper}>
        <LinearGradient 
        colors={colors.gradients.primary}
        style={homeStyles.todoItem}
        start={{x:0,y:0}}
        end={{x:1,y:1}}
        >
          <TouchableOpacity style={homeStyles.checkbox}
          activeOpacity={0.8}
          onPress={()=>handleToggleTodo(item._id)}> 
            <LinearGradient 
            colors={item.isCompleted?colors.gradients.success:colors.gradients.muted}
            style={[homeStyles.checkboxInner,{borderColor:item.isCompleted?"transparent":colors.border}]}
            >
              {item.isCompleted &&(
                <Ionicons name="checkmark" size={16} color={colors.text} />
              )}
            </LinearGradient>
          </TouchableOpacity>
          <View style={homeStyles.todoTextContainer}>
            <Text style={[homeStyles.todoText,
              item.isCompleted &&{textDecorationLine:"line-through" , color: colors.textMuted,opacity:0.7}
            ]}>
              {item.text}
            </Text>
            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={()=>{}} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.warning} style={homeStyles.actionButton}>
                  <Ionicons name='pencil' size={16} color={colors.text} />
                </LinearGradient>
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>{handleDeleteTodo(item._id)}} activeOpacity={0.8}>
                <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                  <Ionicons name='trash' size={16} color={colors.text} />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>
      </View>
    )
  };
  const handleDeleteTodo=async(id:Id<"todo">)=>{
    Alert.alert(
      "Delete Todo",
      "Are you sure you want to delete this todo?",
      [
        {text:"Cancel", style:"cancel"},
        {
          text:"Delete",
          style:"destructive",
          onPress:async()=>{
            deleteTodo({id});
          }
        }
      ]
    )
  };
  return (
    <LinearGradient colors={colors.gradients.background} style={homeStyles.container}>
      <StatusBar barStyle={colors.statusBarStyle} />
      
    <SafeAreaView style={homeStyles.safeArea}>
      <Header />
      <TodoInput />
      <FlatList
        data={todos || []}
        keyExtractor={(item) => item._id}
        renderItem={renderTodoItem}
        style={homeStyles.todoList}
        contentContainerStyle={homeStyles.todoListContainer}
        ListEmptyComponent={<EmptyState/>}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
    </LinearGradient>
    
  );
}
