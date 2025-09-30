// src/screens/CartScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";

export default function CartScreen() {
  // Fake data (keyinchalik backend yoki global state bo‘ladi)
  const [cartItems, setCartItems] = useState([
    {
      id: "1",
      name: "Palov",
      price: 25000,
      quantity: 1,
      image: require("./assets/images/palov.png"),
    },
    {
      id: "2",
      name: "Shashlik",
      price: 18000,
      quantity: 2,
      image: require("./assets/images/shashlik.png"),
    },
    {
      id: "3",
      name: "Somsa",
      price: 8000,
      quantity: 3,
      image: require("./assets/images/somsa.png"),
    },
  ]);

  // Quantity o‘zgartirish
  const updateQuantity = (id, action) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                action === "inc"
                  ? item.quantity + 1
                  : item.quantity > 1
                  ? item.quantity - 1
                  : 1,
            }
          : item
      )
    );
  };

  // Umumiy hisob
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const delivery = cartItems.length > 0 ? 5000 : 0; // 5 ming so‘m delivery
  const total = subtotal + delivery;

  // Har bir item UI
  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image source={item.image} style={styles.image} />
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>{item.price.toLocaleString()} so‘m</Text>
      </View>

      {/* Quantity */}
      <View style={styles.qtyContainer}>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQuantity(item.id, "dec")}
        >
          <Text style={styles.qtyText}>-</Text>
        </TouchableOpacity>
        <Text style={styles.qtyValue}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.qtyBtn}
          onPress={() => updateQuantity(item.id, "inc")}
        >
          <Text style={styles.qtyText}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>🛒 Mening savatim</Text>

      {/* Agar savat bo‘sh bo‘lsa */}
      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Savat hozircha bo‘sh 😔</Text>
        </View>
      ) : (
        <>
          {/* Cart List */}
          <FlatList
            data={cartItems}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 120 }}
          />

          {/* Summary */}
          <View style={styles.summary}>
            <View style={styles.row}>
              <Text style={styles.label}>Mahsulotlar:</Text>
              <Text style={styles.value}>
                {subtotal.toLocaleString()} so‘m
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Yetkazib berish:</Text>
              <Text style={styles.value}>
                {delivery.toLocaleString()} so‘m
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.totalLabel}>Jami:</Text>
              <Text style={styles.totalValue}>
                {total.toLocaleString()} so‘m
              </Text>
            </View>

            {/* Checkout Button */}
            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Buyurtma berish</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9F9F9",
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
  },
  itemPrice: {
    fontSize: 14,
    color: "#888",
  },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    backgroundColor: "#eee",
    padding: 6,
    borderRadius: 8,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#333",
  },
  qtyValue: {
    marginHorizontal: 8,
    fontSize: 16,
    fontWeight: "600",
  },
  summary: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    fontSize: 15,
    color: "#555",
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "700",
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "700",
    color: "#00C897",
  },
  checkoutBtn: {
    backgroundColor: "#00C897",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 18,
    color: "#888",
  },
});
