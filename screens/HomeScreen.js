import React, { useState } from "react";
import {
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const HomeScreen = ({ navigation }) => {
  const [city, setCity] = useState("");
  //   console.log(city);

  return (
    <View style={styles.homeContainer}>
      <Text style={styles.title}>Weather App</Text>
      <TextInput
        placeholder="Enter City Name"
        style={styles.input}
        onChangeText={setCity}
        value={city}
        autoFocus
      />
      <Pressable
        style={({ pressed }) => [
          styles.buttonContainer,
          { backgroundColor: pressed ? "#c39710" : "#ddb130" },
        ]}
        onPress={() => {
          navigation.navigate("Weather", { city });
          setCity("");
        }}
      >
        <Text style={styles.buttonText}>Get Weather</Text>
      </Pressable>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  homeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 0,
    backgroundColor: "#191934",
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 50,
    borderBottomWidth: 2,
    borderBottomColor: "#ddb130",
    color: "#ffffff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#8d9767",
    padding: 10,
    borderRadius: 5,
    outlineStyle: "none",
    width: 250,
    color: "#ffffff",
  },
  buttonContainer: {
    backgroundColor: "#ddb130",
    paddingVertical: 10,
    paddingHorizontal: 21,
    borderRadius: 8,
    shadowColor: "#ffffff",
    shadowOpacity: 0.25,
    marginTop: 20,
    outlineWidth: 0,
  },
  buttonText: {
    color: "#000000",
    fontSize: 14,
    fontWeight: 500,
    textAlign: "center",
  },
});
