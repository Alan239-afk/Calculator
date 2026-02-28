import { View, Text, TextInput } from "react-native";
import React, { useState } from "react";

const section1 = ({nums}) => {
   const [curr, setcurr] = useState("");
return(
  <View>
    <Text>hellio</Text>
      <TextInput
        placeholder="write here"
        value={nums}
        onChangeText={(text) => setcurr(text)}
        keyboardType="numeric"
      ></TextInput>
  </View>
)
}
const UpperSection = () => {
  return (
    <View>
      
    </View>
  );
};

export default UpperSection;
