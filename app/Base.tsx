import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import calculation from "./calculation";
import UpperSection from "./UpperSection";
import { ScrollView } from "react-native";

const BaseLayer = () => {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "+", "-", "/", "*", "AC", "**"];
  const [input, setInput] = useState("");
  const [text, settext] = useState("");
  const [result, setresult] = useState("");
  function handleinput(num: any) {
    setInput((prev) => prev + num);
    
    if (num === "AC") {
      setInput("");
      setresult("");
    }
    if (num === "**") {
      setInput(input.slice(0, -1));
    }
  }
  
  // Delete last character
  // const deleteOne = () => {
  //   setInput(input.slice(0, -1));
  // };
  return (
    <ScrollView>
      <View style={styles.BaseMain1}>
        <View style={styles.BaseMain2}>
          {nums.map((numbers, Index) => {
            return (
              <View style={styles.BaseMain3}>
                <TouchableOpacity
                  key={Index}
                  onPress={() => handleinput(numbers)}
                  style={styles.BaseMain3}
                >
                  <Text style={{ fontSize: 30 }}>{numbers}</Text>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
};
const styles = StyleSheet.create({
  BaseMain1: {
    flex: 1,
    backgroundColor: "blue",
  },
  Basemn2: {},
  BaseMain2: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    alignItems: "center",
    justifyContent: "center",
  },
  BaseMain3: {
    height: 70,
    width: 90,
    backgroundColor: "pink",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 25,
  },
});
export default BaseLayer;
