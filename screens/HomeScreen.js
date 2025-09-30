// src/screens/HomeScreen.js
import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import Section from "../components/Section";
import ProductCard from "../components/ProductCard";
import RecommendedSection from "../components/RecommendedSection"; // ✅ qo‘shildi

import products from "./data/products";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Header />

        {/* Search Bar */}
        <SearchBar />

        {/* Recommended Section */}
        <RecommendedSection navigation={navigation} />

        {/* Popular Products Section */}
        <Section title="Popular Products">
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() =>
                  navigation.navigate("ProductDetail", { product })
                }
              />
            ))}
          </ScrollView>
        </Section>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F2FFFB",
  },
  container: {
    paddingBottom: 120,
  },
});
