import "./global.css"
import React from 'react';
import { Supabase } from "@/utils/Supabase";
import { useState, useEffect } from "react";
import { Text, View , TextInput, Button } from "react-native";
 interface TextComp{
  setText:String;
 }
export default function App() {
  const [text, setText] = useState<string>("")
 async function handleSubmit(){
if(text){
try {

     await Supabase.from("posts").insert([{title:text}])
  console.log(text)
} catch (error) {
  console.log(error)
}
}
}

  
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl font-bold text-blue-500">
        Welcome to Nativewind!
      </Text>
    
   < TextInput value={text} className="bg-red-700 w-full"   onChangeText={setText}/>
    <Button title="Submit" onPress={handleSubmit} />

    </View>
  );
}