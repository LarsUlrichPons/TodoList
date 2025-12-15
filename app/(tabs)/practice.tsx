import React from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const getfullname =(firstname:string, secondname:string,lastname:string)=> {return firstname + ' ' + secondname + ' ' + lastname}

type CatProps = {name:string;};

const Cat = (props: CatProps) => {
  return(
    <View>
        <Text className='text-3xl text-white'>Hello, i am {props.name} </Text>

    </View>
  )
}


const practice = () => {
  return (
    <SafeAreaView className='flex-1 bg-slate-800'>
        <View className=' flex-1 items-center justify-center '>
        <View>
            <Cat  name = 'nigger' />
        </View>
        </View>
        
    </SafeAreaView>
  )
}

export default practice