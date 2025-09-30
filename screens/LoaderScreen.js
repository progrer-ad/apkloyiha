// src/screens/LoaderScreen.js
import React, { useEffect } from "react";
import { View, Text, ActivityIndicator, Image, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoaderScreen({ navigation }) {
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const userToken = await AsyncStorage.getItem("userToken");
        setTimeout(() => {
          if (userToken) {
            // agar login qilgan bo‘lsa
            navigation.replace("Home");
          } else {
            // login qilmagan bo‘lsa
            navigation.replace("Start"); // bu sening Organization/Customer sahifang
          }
        }, 2000);
      } catch (e) {
        console.log("Error checking login:", e);
        navigation.replace("Start");
      }
    };

    checkLogin();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require("./assets/logo.png")} style={styles.logo} />
      <Text style={styles.title}>SecondServe</Text>
      <ActivityIndicator size="large" color="#00bfff" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#fff" 
  },
  logo: { width: 100, height: 100, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, color: "#00bfff" },
});
