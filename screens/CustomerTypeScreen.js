// src/screens/CustomerTypeScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function CustomerTypeScreen({ navigation }) {
  const handleSelect = async (type) => {
    try {
      // Tanlovni saqlash (keyinchalik ishlatish uchun)
      await AsyncStorage.setItem("customerType", type);
    } catch (e) {
      console.log("Error saving customer type:", e);
    }
    // Login sahifaga o'tkazish
    navigation.navigate("Login");
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require("./assets/logo.png")} style={styles.logo} />

      {/* Title */}
      <Text style={styles.title}>What describes you best?</Text>

      {/* Options */}
      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => handleSelect("restaurant")}
      >
        <Text style={styles.optionText}>🍴 Restaurant</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => handleSelect("shop")}
      >
        <Text style={styles.optionText}>🛒 Shop</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => handleSelect("charity")}
      >
        <Text style={styles.optionText}>❤️ Charity</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.optionButton}
        onPress={() => handleSelect("others")}
      >
        <Text style={styles.optionText}>⭐ Others</Text>
      </TouchableOpacity>

      {/* Login link */}
      <Text style={styles.loginText}>
        Already have an account?{" "}
        <Text
          style={styles.loginLink}
          onPress={() => navigation.navigate("Login")}
        >
          Login
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 30,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 30,
    color: "#333",
    textAlign: "center",
  },
  optionButton: {
    width: "100%",
    backgroundColor: "#b2dfdb",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  optionText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#004d40",
  },
  loginText: {
    marginTop: 30,
    fontSize: 14,
    color: "#444",
  },
  loginLink: {
    color: "#1e88e5",
    fontWeight: "600",
  },
});
