import React, { useState } from 'react';
import { View, TextInput, FlatList, KeyboardAvoidingView, Platform, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useTodo } from '@/hooks/useTodos'; // Fixed import name to plural 'useTodos'
import TodoItem from '@/components/TodoItem';
import { MaterialCommunityIcons,Ionicons,Feather} from '@expo/vector-icons';

export default function HomeScreen() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodo();
  const [text, setText] = useState('');

  const handleAdd = () => {
    addTodo(text);
    setText('');
  };

  // Formatting the date for the header
  const todayDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long', 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar style="dark" />
      
      <View className="flex-1 px-5 pt-4">
        
        {/* --- FIXED HEADER START --- */}
        <View className="mt-6 mb-6"> 
          <View className="flex-row justify-between items-center bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
            
            {/* Left Side: Date & Title */}
            <View className="flex-1">
              <Text className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                {todayDate}
              </Text>
              <Text className="text-2xl font-extrabold text-slate-900">
                Todays Tasks
              </Text>
            </View>

            {/* Right Side: Task Counter Badge */}
            {/* Added ml-4 to prevent overlapping with text */}
            <View className="ml-4 items-center justify-center bg-blue-50 h-12 w-12 rounded-full border border-blue-100">
              <Text className="text-blue-600 font-bold text-lg">
                {todos.length}
              </Text>
            </View>
            
          </View>
        </View>
        {/* --- FIXED HEADER END --- */}

        {/* The List */}
        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoItem item={item} onToggle={toggleTodo} onDelete={deleteTodo} />
          )}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View className="items-center justify-center mt-20">
              <Ionicons name="clipboard-outline" size={80} color="#cbd5e1" />
              <Text className="text-slate-400 mt-4 text-lg font-medium">No tasks yet</Text>
              <Text className="text-slate-400 text-sm">Add a task to get started</Text>
            </View>
          }
        />

        {/* Floating Input Bar */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
          className="absolute bottom-8 left-5 right-5"
        >
          <View className="flex-row items-center bg-white rounded-full pl-5 pr-2 py-2 shadow-xl border border-slate-100">
            <TextInput
              className="flex-1 py-3 text-lg text-slate-800"
              placeholder="What needs to be done?"
              placeholderTextColor="#94a3b8"
              value={text}
              onChangeText={setText}
            />
            <TouchableOpacity 
              onPress={handleAdd}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="send-circle" size={48} color="#0f172a" />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>

      </View>
    </SafeAreaView>
  );
}