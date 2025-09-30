// src/components/RecommendedSection.js
import React from "react";
import { ScrollView } from "react-native";
import Section from "./Section";
import ProductCard from "./ProductCard";
import products from "../screens/data/products"; // ✅ umumiy productlar

export default function RecommendedSection({ navigation }) {
  // Masalan: faqat 3 ta maxsulotni tanlaymiz
  const recommended = products.slice(0, 3);

  return (
    <Section title="Recommended for you">
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recommended.map((product) => (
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
  );
}
