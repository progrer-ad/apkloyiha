import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Section({ title, children, onPressMore }) {
  return (
    <View style={styles.container}>
      {/* Header row */}
      <View style={styles.header}>
        <View style={styles.titleWrapper}>
          <View style={styles.accentBar} />
          <Text style={styles.title}>{title}</Text>
        </View>

        {onPressMore && (
          <TouchableOpacity onPress={onPressMore}>
            <Text style={styles.seeAll}>See All →</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Children (cards) */}
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 12,
  },
  titleWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  accentBar: {
    width: 4,
    height: 18,
    backgroundColor: "#6A994E", // yashil accent
    borderRadius: 2,
    marginRight: 8,
  },
  title: {
    fontWeight: "700",
    fontSize: 18,
    color: "#333",
  },
  seeAll: {
    fontSize: 14,
    color: "#1e88e5",
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 16,
  },
});
