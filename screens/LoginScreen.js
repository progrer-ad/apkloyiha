// src/screens/LoginScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { Ionicons, AntDesign, FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState(""); // Email orqali login qilamiz
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const COLORS = {
    primary: "#6A994E",
    secondary: "#A7C957",
    background: ["#ffffff", "#ffffff"],
    textDark: "#333333",
    textLight: "#FFFFFF",
    inputBg: "#FFFFFF",
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("⚠️ Error", "Please enter your email and password!");
      return;
    }

    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (!storedUser) {
        Alert.alert("❌ Error", "No user found. Please register first!");
        return;
      }

      const parsedUser = JSON.parse(storedUser);

      if (parsedUser.email === email && parsedUser.password === password) {
        Alert.alert("✅ Success", "Login successful!");
        navigation.replace("Main"); // Asosiy sahifaga o‘tkazamiz
      } else {
        Alert.alert("❌ Error", "Invalid email or password!");
      }
    } catch (e) {
      console.log("Error reading user:", e);
      Alert.alert("❌ Error", "Something went wrong, please try again.");
    }
  };

  const handleSocialLogin = (provider) => {
    Alert.alert(`${provider} Login`, "This service will be available soon 🚀");
  };

  return (
    <LinearGradient colors={COLORS.background} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1, width: "100%" }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.title}>Welcome Back!</Text>

          {/* Logo */}
          <Image source={require("./assets/logo.png")} style={styles.logo} />

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#999"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color={COLORS.primary} />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot your password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            style={styles.loginButtonWrapper}
          >
            <LinearGradient
              colors={[COLORS.secondary, COLORS.primary]}
              style={styles.loginButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.loginText}>LOGIN</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.line} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialRow}>
            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("Google")}
            >
              <AntDesign name="google" size={28} color="#DB4437" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("Apple")}
            >
              <AntDesign name="apple1" size={28} color={COLORS.textDark} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.socialButton}
              onPress={() => handleSocialLogin("Facebook")}
            >
              <FontAwesome name="facebook" size={28} color="#1877F2" />
            </TouchableOpacity>
          </View>

          {/* Sign Up Link */}
          <Text style={styles.signupText}>
            Don’t have an account?{" "}
            <Text
              style={styles.signupLink}
              onPress={() => navigation.navigate("Register")}
            >
              Sign Up
            </Text>
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 50,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#444",
    marginBottom: 10,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 50,
    resizeMode: "contain",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 15,
    width: "100%",
    marginBottom: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  input: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    color: "#333",
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 30,
  },
  forgotText: {
    color: "#6A994E",
    fontWeight: "600",
    fontSize: 14,
  },
  loginButtonWrapper: {
    width: "100%",
    borderRadius: 15,
    elevation: 8,
    shadowColor: "#6A994E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  loginButton: {
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
  },
  loginText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 40,
  },
  line: {
    flex: 1,
    height: 1.5,
    backgroundColor: "#ccc",
  },
  dividerText: {
    marginHorizontal: 15,
    color: "#666",
    fontSize: 14,
    fontWeight: "500",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "70%",
    marginBottom: 40,
  },
  socialButton: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  signupText: {
    fontSize: 15,
    color: "#444",
  },
  signupLink: {
    color: "#A7C957",
    fontWeight: "700",
  },
});
