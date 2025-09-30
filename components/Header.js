// src/components/Header.js
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useIsFocused, useNavigation } from "@react-navigation/native";

export default function Header() {
  const [user, setUser] = useState(null);
  const [location, setLocation] = useState("No location");
  const isFocused = useIsFocused(); // sahifa qaytadan fokus bo‘lganda yangilash
  const navigation = useNavigation();

  useEffect(() => {
    if (isFocused) {
      loadUser();
      loadLocation();
    }
  }, [isFocused]);

  const loadUser = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (e) {
      console.log("Error loading user:", e);
    }
  };

  const loadLocation = async () => {
    try {
      const saved = await AsyncStorage.getItem("userLocation");
      if (saved) {
        const data = JSON.parse(saved);

        if (data.houseType === "house") {
          setLocation(`${data.neighborhood || "Unknown"} • House ${data.apartment || "-"}`);
        } else if (data.houseType === "apartment") {
          setLocation(
            `${data.neighborhood || "Unknown"} • Building ${data.building || "-"}, Floor ${
              data.floor || "-"
            }, Apt ${data.apartment || "-"}`
          );
        } else {
          setLocation("No location");
        }
      } else {
        setLocation("No location");
      }
    } catch (e) {
      console.log("Error loading location:", e);
    }
  };

  return (
    <LinearGradient
      colors={["#6A994E", "#A7C957"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      {/* Left side: Avatar + Greeting */}
      <View style={styles.left}>
        <Image
          source={{
            uri: user?.avatar || "https://i.pravatar.cc/100",
          }}
          style={styles.avatar}
        />
        <View style={styles.greeting}>
          <Text style={styles.hello}>Hi,</Text>
          <Text style={styles.username}>
            {user?.fullName ? user.fullName : "Guest"} 👋
          </Text>
        </View>
      </View>

      {/* Location pill */}
      <TouchableOpacity
        style={styles.location}
        onPress={() => navigation.navigate("Location")} // 👈 bosilganda LocationScreen ga o‘tadi
      >
        <Ionicons name="location-outline" size={16} color="#333" />
        <Text numberOfLines={1} style={styles.locationText}>
          {location}
        </Text>
        <Ionicons name="chevron-down" size={14} color="#333" />
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "#fff",
  },
  greeting: {
    marginLeft: 10,
  },
  hello: {
    color: "#fff",
    fontSize: 12,
  },
  username: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  location: {
    flex: 2,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginHorizontal: 8,
  },
  locationText: {
    fontSize: 12,
    fontWeight: "600",
    marginHorizontal: 4,
    color: "#333",
    maxWidth: 140, // uzun text sig‘ishi uchun
  },
});
