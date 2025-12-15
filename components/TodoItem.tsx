import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Todo } from '@/hooks/useTodos';
import { Ionicons,Feather } from '@expo/vector-icons';

interface Props {
  item: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoItem({ item, onToggle, onDelete }: Props) {
  return (
    <View className="flex-row items-center bg-white p-4 rounded-2xl mb-3 shadow-sm border border-slate-100">
      {/* Checkbox & Text Area */}
      <TouchableOpacity 
        className="flex-1 flex-row items-center gap-3"
        onPress={() => onToggle(item.id)}
        activeOpacity={0.7}
      >
        <Ionicons 
          name={item.completed ? "checkmark-circle" : "ellipse-outline"} 
          size={26} 
          color={item.completed ? "#22c55e" : "#94a3b8"} 
        />
        <Text 
          className={`text-lg flex-1 ${item.completed ? 'text-slate-400 line-through' : 'text-slate-800'}`}
        >
          {item.text}
        </Text>
      </TouchableOpacity>

      {/* Delete Button */}
      <TouchableOpacity 
        onPress={() => onDelete(item.id)} 
        className="bg-red-50 p-2 rounded-full"
      >
        <Feather name="trash" size={20} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
}