// src/screens/ProductDetailScreen.js
import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity(quantity + 1);
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleAddToCart = () => {
    navigation.navigate("Cart", { product, quantity });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Product Image */}
      <Image source={product.image} style={styles.image} />

      {/* Product Info */}
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.description}>{product.description}</Text>

      {/* Price Section */}
      <View style={styles.priceWrapper}>
        <Text style={styles.price}>{product.price} so'm</Text>
        {product.discount && (
          <Text style={styles.discount}>-{product.discount}%</Text>
        )}
      </View>

      {/* Dates */}
      <View style={styles.dates}>
        <Text style={styles.dateText}>
          📅 Ishlab chiqarilgan: {product.manufactureDate}
        </Text>
        <Text style={styles.dateText}>
          ⏳ Yaroqlilik muddati: {product.expiryDate}
        </Text>
      </View>

      {/* Quantity Selector */}
      <View style={styles.quantityWrapper}>
        <TouchableOpacity style={styles.qtyButton} onPress={decreaseQuantity}>
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.quantity}>{quantity}</Text>
        <TouchableOpacity style={styles.qtyButton} onPress={increaseQuantity}>
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Add to Cart Button */}
      <TouchableOpacity onPress={handleAddToCart} style={styles.buttonWrapper}>
        <LinearGradient
          colors={["#6A994E", "#00C897"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>🛒 Savatga qo‘shish</Text>
        </LinearGradient>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#F9FFFB",
  },
  image: {
    width: "100%",
    height: 280,
    borderRadius: 20,
    marginBottom: 20,
    resizeMode: "cover",
    elevation: 5,
  },
  name: {
    fontSize: 26,
    fontWeight: "800",
    color: "#333",
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
    lineHeight: 22,
  },
  priceWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  price: {
    fontSize: 22,
    fontWeight: "700",
    color: "#00C897",
    marginRight: 10,
  },
  discount: {
    fontSize: 18,
    fontWeight: "700",
    color: "red",
    backgroundColor: "#FFECEC",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  dates: {
    marginBottom: 25,
    alignItems: "center",
  },
  dateText: {
    fontSize: 14,
    color: "#444",
    marginBottom: 5,
  },
  quantityWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 25,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 8,
    elevation: 3,
  },
  qtyButton: {
    padding: 10,
  },
  qtyText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#00C897",
  },
  quantity: {
    fontSize: 18,
    fontWeight: "700",
    marginHorizontal: 15,
  },
  buttonWrapper: {
    width: "100%",
  },
  button: {
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
  },
});
