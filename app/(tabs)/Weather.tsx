import { Feather } from '@expo/vector-icons';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const API_KEY = 'd27f3e5439de1b16559cb057716f5574'; 
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export default function App() {
  const [city, setCity] = useState('Manila');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const fetchWeather = async () => {
    if (!city) return;
    setLoading(true);
    try {
      const response = await axios.get(`${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`);
      setWeather(response.data);
    } catch (err) {
      setWeather(null); 
      setModalVisible(true);
    } finally {
      setLoading(false);
    }
  };

  const getBackgroundColor = (condition: string) => {
    if (!condition) return '#FFB66B';
    switch (condition.toLowerCase()) {
      case 'clear':       return '#FDB813'; 
      case 'clouds':      return '#6B7280'; 
      case 'rain':        return '#3B82F6'; 
      case 'drizzle':     return '#60A5FA'; 
      case 'thunderstorm':return '#1E1B4B'; 
      case 'snow':        return '#9CA3AF'; 
      case 'mist':
      case 'fog':         return '#818CF8'; 
      default:            return '#FFFFFF';
    }
  };

  const formatCityTime = (timezoneOffset: number) => {
    const d = new Date();
    const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
    const cityTime = utc + (1000 * timezoneOffset);
    return new Date(cityTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatCityDate = (timezoneOffset: number) => {
    const d = new Date();
    const utc = d.getTime() + (d.getTimezoneOffset() * 60000);
    const cityTime = utc + (1000 * timezoneOffset);
    return new Date(cityTime).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  useEffect(() => {
    fetchWeather();
  }, []); 

  return (
    <SafeAreaView 
      className='flex-1  items-center'
      style={{ backgroundColor: getBackgroundColor(weather?.weather?.[0]?.main) }}
    >
    
      {/* Search Input */}
      <View className='flex-row items-center w-11/12 border rounded-2xl border-neutral-500 bg-white px-3 py-2 mt-10 shadow-lg'>
        <Feather name="search" size={20} color="black" className="mr-3" />
        <TextInput
          placeholder='Enter a city'
          placeholderTextColor="#d1d5db"
          onChangeText={setCity}
          onSubmitEditing={fetchWeather}
          className='flex-1 text-black text-lg font-medium' 
        />
      </View>

      {loading && <ActivityIndicator size="large" color="#ffffff" />}

      {weather && (
        <View className='flex-1 items-center justify-center'>
          <Text className='pb-3 color-white font-light text-lg'>
             {formatCityDate(weather?.timezone)}
          </Text>
          <Text className='pb-3 color-white font-light text-3xl'>
             {formatCityTime(weather?.timezone)}
          </Text>
          <Text className='pb-1 color-white font-semibold text-4xl tracking-widest uppercase'>
             {weather?.name}
          </Text>
          
          {/* --- THE NEW IMAGE COMPONENT --- */}
          <Image 
            source={{ uri: `https://openweathermap.org/img/wn/${weather?.weather?.[0]?.icon}@4x.png` }}
            style={{ width: 220, height: 220 }} // Made it big for impact
            resizeMode="contain"
          />
          
          <Text className='color-white font-extralight text-6xl'>
             {Math.round(weather?.main?.temp)}°
          </Text>
          
          <Text className='text-white text-xl mt-2 font-medium uppercase tracking-widest'>
            {weather?.weather?.[0]?.description}
          </Text>
        </View>
      )}

      {/* Error Modal */}
      <Modal
          animationType="fade"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View className="flex-1 justify-center items-center bg-black/50">
            <View className="bg-white w-3/4 p-6 rounded-3xl items-center shadow-lg">
              <Feather name="alert-circle" size={48} color="#DD2476" className="mb-4" />
              <Text className="text-xl font-bold text-gray-800 mb-2">City Not Found</Text>
              <Text className="text-gray-500 text-center mb-6">
                 We couldnt find {city}.
              </Text>
              <TouchableOpacity 
                onPress={() => setModalVisible(false)}
                className="bg-[#DD2476] px-6 py-3 rounded-full w-full"
              >
                <Text className="text-white font-bold text-center text-lg">Try Again</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
   
    </SafeAreaView>
  );
}