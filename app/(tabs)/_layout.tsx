import { AntDesign, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{headerShown:false, tabBarShowLabel:false}}>
        
        {/* Screen 1: Icon is defined here */}
        <Tabs.Screen 
            name='homescreen' // Trailing space removed
            options={{
                title:"Home", 
                tabBarIcon:({color,size})=> (
                    <MaterialIcons name='edit-note' color={color} size={size}/>
                ), 
            }} 
        />
        
        {/* Screen 2: Icon needs to be defined here */}
        <Tabs.Screen 
            name='practice' // Trailing space removed
            options={{
                title:"Try",
                // ADD THIS SECTION to define the icon for the 'practice' screen
                tabBarIcon:({color,size})=> (
                    <AntDesign name='code' color={color} size={size}/> 
                    
                ),
            }}
        />

         <Tabs.Screen 
            name='Weather' // Trailing space removed
            options={{
                title:"Try",
                // ADD THIS SECTION to define the icon for the 'practice' screen
                tabBarIcon:({color,size})=> (
                    <MaterialCommunityIcons name='weather-cloudy' color={color} size={size}/> 
                    
                ),
            }}
        />

    </Tabs>
  );
}