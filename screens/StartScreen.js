// src/screens/StartScreen.js
import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function StartScreen({ navigation }) {
  const [selectedRole, setSelectedRole] = useState(null);

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Image source={require("./assets/logo.png")} style={styles.logo} />

      {/* Title */}
      <Text style={styles.title}>SecondServe</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Save food • Support Community • Reduce waste
      </Text>

      {/* Buttons row */}
      <View style={styles.buttonRow}>
        {/* Organization */}
        <TouchableOpacity
          style={[
            styles.orgButton,
            selectedRole === "organization" && styles.activeOrgButton,
          ]}
          onPress={() => {
            setSelectedRole("organization");
            navigation.navigate("OrganizationLogin");
          }}
        >
          <Text style={styles.orgText}>🍽 Organization</Text>
        </TouchableOpacity>

        {/* Customer */}
        <TouchableOpacity
          style={[
            styles.custButton,
            selectedRole === "customer" && styles.activeCustButton,
          ]}
          onPress={() => {
            setSelectedRole("customer");
            navigation.navigate("CustomerType");
          }}
        >
          <Text style={styles.custText}>👥 Customer</Text>
        </TouchableOpacity>
      </View>

      {/* Get Started */}
      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.startText}>Get Started Here →</Text>
      </TouchableOpacity>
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
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#00bfff",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 40,
    color: "#000",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 40,
  },
  orgButton: {
    flex: 1,
    backgroundColor: "#b2fab4",
    marginRight: 10,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  custButton: {
    flex: 1,
    backgroundColor: "#bbdefb",
    marginLeft: 10,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  activeOrgButton: {
    backgroundColor: "#66bb6a", // Organization tanlanganda yashilroq
  },
  activeCustButton: {
    backgroundColor: "#42a5f5", // Customer tanlanganda ko‘kroq
  },
  orgText: {
    color: "#2e7d32",
    fontWeight: "600",
    fontSize: 16,
  },
  custText: {
    color: "#1565c0",
    fontWeight: "600",
    fontSize: 16,
  },
  startButton: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    backgroundColor: "#00c6ff",
  },
  startText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
