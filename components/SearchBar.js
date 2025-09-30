import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SearchBar() {
  return (
    <View style={styles.container}>
      {/* Search Icon */}
      <Ionicons name="search-outline" size={20} color="#666" />

      {/* Input */}
      <TextInput
        placeholder="Filter by"
        placeholderTextColor="#999"
        style={styles.input}
      />

      {/* Right icons */}
      <Ionicons name="pencil-outline" size={20} color="#666" style={styles.icon} />
      <Ionicons name="notifications-outline" size={20} color="#666" style={styles.icon} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },
  icon: {
    marginLeft: 10,
  },
});
