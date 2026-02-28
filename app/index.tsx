import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import BaseLayer from "./Base";
import { Link } from "expo-router";
import UpperSection from "./UpperSection";
import { useState } from "react";

export default function Index() {
  const nums = [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    0,
    "+",
    "-",
    "/",
    "*",
    "AC",
    "⋘",
    "=",
  ];
  const [input, setInput] = useState("");
  const [text, settext] = useState("");
  const [result, setresult] = useState("");
  // function calculationn(arr:any , len : Number){
  //   for()

  // }
  function countLetter(str, letter) {
 let count = 0;

  for (let char of str) {
    if (char === letter) {
      count++;
    }
  }

  return count;
}

  function handleinput(num: any) {
    setInput((prev) => {
      if (num !== "=") {
        return prev + num;
      }
      return prev;
    });

    if (num === "AC") {
      setInput("");
      setresult("");
    }
    if (num === "⋘") {
      setInput(input.slice(0, -1));
    }
    if (num === "=") {
      if (
        (countLetter(input,"+") >1 )) {
        Alert.alert("write correct syntax")
      }
      let ans = 0;

      if (input.includes("+")) {
        const parts = input.split("+");

        const numss = parts.map(Number);

        ans = numss.reduce((sum, n) => sum + n, 0);
      } else if (input.includes("-")) {
        const parts = input.split("-");

        const numsss = parts.map(Number);

        ans = numsss.reduce((sub, n) => sub - n);
      } else if (input.includes("*")) {
        const parts = input.split("*");

        const numssss = parts.map(Number);

        ans = numssss.reduce((mul, n) => mul * n);
      } else if (input.includes("/")) {
        const parts = input.split("/");
        ans = Number(parts[0]) / Number(parts[1]);
      }
      const res: string = ans.toString();

      setresult(res);
      setInput(res);
    }
  }
  // const calculate = () => {};
  return (
    <View style={styles.main1}>
      <View style={styles.main2}>
        <Text style={styles.main2Text}>{input}</Text>
        {/* <Text style={styles.main2Text}>{result}</Text> */}
      </View>
      <View style={styles.main3}>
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
                      <Text style={{ fontSize: 40 , color : "white"}}>{numbers}</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main1: {
    flex: 1,
    backgroundColor : "black"
  },
  main2: {
    flex: 1,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    marginRight: 15,
    // marginBottom : 20
    paddingBottom: 25,
    // backgroundColor: "grey",
  },
  main2Text: {
    fontSize: 30,
    color : "white",
  },
  main3: {
    flex: 1.5,
    backgroundColor: "#333332",
    borderRadius: 25,
  },
  BaseMain1: {
    flex: 1,
    // backgroundColor: "blue",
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
    backgroundColor: "#333332",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 25,
  },
});
