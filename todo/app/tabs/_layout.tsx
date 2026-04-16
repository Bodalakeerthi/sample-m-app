import { Tabs } from "expo-router";
import { Ionicons} from "@expo/vector-icons";
import useTheme from "@/hooks/usetheme";
const TabLayout = () => {

    const {colors}=useTheme();
  return (  
    
    <Tabs
    screenOptions={
        {
            tabBarActiveTintColor:colors.primary,
            tabBarInactiveTintColor:colors.textMuted,
            tabBarStyle:{
                backgroundColor:colors.surface,
                borderTopColor:colors.border,
                height:70,
                paddingTop:10,
                paddingBottom:10
            },
            tabBarLabelStyle:{
                fontSize:14,
                fontWeight:"600"
            },
            headerShown:false
        }
        
    }
    >
        <Tabs.Screen name="index" 
        options={{
            title: "todos",
            tabBarIcon:({color,size})=>
                (
                    <Ionicons name="flash-outline" size={size} color={color}/>
                )
        }}  
        />
        <Tabs.Screen name="settings" 
        options={{
            title: "Settings",
            tabBarIcon:({color,size})=>
                (
                    <Ionicons name="settings" size={size} color={color}/>
                )
        }} />
    </Tabs>
  );
}

export default TabLayout