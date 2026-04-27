import { createHomeStyles } from "@/assets/styles/home.styles";
import useTheme from "@/hooks/usetheme";
import { Text, StatusBar, FlatList, View, TouchableOpacity, Alert, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Header } from "@/components/header";
import { TodoInput } from "@/components/todoInput";
import { api } from "@/convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { Doc, Id } from "@/convex/_generated/dataModel";
import Ionicons from "@expo/vector-icons/build/Ionicons";
import { EmptyState } from "@/components/emptystate";
import { useState } from "react";

type todo=Doc<"todo">;

export default function Index()
 {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const todos=useQuery(api.todo.getTodos);
  const toggleTodo=useMutation(api.todo.toggleTodo);
  const deleteTodo=useMutation(api.todo.deleteTodo);
  const updateTodo=useMutation(api.todo.updateTodo);
  const [editingId,setEditingId]=useState<Id<"todo">|null>(null);
  const [editingText,setEditingText]=useState("");
  const renderTodoItem=({item}:{item:todo})=>{
    const handleToggleTodo=async(id:Id<"todo">)=>{
      try{
        await toggleTodo({id});
      }
      catch{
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
           {editingId===item._id?
           (
            <View style={homeStyles.editContainer}>
              <TextInput
                style={homeStyles.editInput}
                value={editingText}
                onChangeText={setEditingText}
                placeholder="Edit todo..."
                placeholderTextColor={colors.textMuted}
                autoFocus
              />
              <View style={homeStyles.editButton}>
                <TouchableOpacity onPress={handleSaveTodo} activeOpacity={0.8} disabled={!editingText.trim()}>
                  <LinearGradient colors={editingText.trim()?colors.gradients.success:colors.gradients.muted} 
                  style={homeStyles.actionButton}
                  >
                    <Ionicons name='checkmark' size={16} color={colors.text} />
                    <Text style={{color:colors.text}}>Save</Text>

                  </LinearGradient>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleCancelTodo} activeOpacity={0.8}>
                  <LinearGradient colors={colors.gradients.danger} style={homeStyles.actionButton}>
                    <Ionicons name='close' size={16} color={colors.text} />
                    <Text style={{color:colors.text}}>Cancel</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
           ):
           (
             <View style={homeStyles.todoTextContainer}>
              <Text style={[homeStyles.todoText,
                item.isCompleted &&{textDecorationLine:"line-through" , color: colors.textMuted,opacity:0.7}
              ]}>
                {item.text}
              </Text>
            <View style={homeStyles.todoActions}>
              <TouchableOpacity onPress={()=>{handleEditTodo(item)}} activeOpacity={0.8}>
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
         )}
        </LinearGradient>
      </View>
    )
  };
  const handleEditTodo=(todo:todo)=>{
    setEditingText(todo.text);
    setEditingId(todo._id);


  } 
  const handleSaveTodo=async()=>{
    if(editingId){
      try{
        await updateTodo({id:editingId,text:editingText.trim()});
        setEditingId(null);
        setEditingText("");
      }
      catch{
        Alert.alert("Failed to update todo:");
      }

  }
}
  const handleCancelTodo=()=>{
    setEditingId(null);
    setEditingText("");
  }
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
