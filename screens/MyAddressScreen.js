import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
} from "react-native";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";
import MapView, { Marker } from "react-native-maps";

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);
  const [houseType, setHouseType] = useState("house");
  const [neighborhood, setNeighborhood] = useState("");
  const [building, setBuilding] = useState("");
  const [entrance, setEntrance] = useState("");
  const [floor, setFloor] = useState("");
  const [apartment, setApartment] = useState("");
  const [savedAddress, setSavedAddress] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadSavedLocation();
  }, []);

  const loadSavedLocation = async () => {
    try {
      const saved = await AsyncStorage.getItem("userLocation");
      if (saved) {
        const data = JSON.parse(saved);
        setCoords(data.coords);
        setSavedAddress(data);
      }
    } catch (e) {
      console.log("Error loading location:", e);
    }
  };

  const getCurrentLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Location access is required!");
      return;
    }

    let location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);
  };

  const saveLocation = async () => {
    if (!neighborhood || !apartment) {
      Alert.alert("Error", "Please fill in required fields!");
      return;
    }

    const data = {
      coords,
      houseType,
      neighborhood,
      building,
      entrance,
      floor,
      apartment,
    };

    try {
      await AsyncStorage.setItem("userLocation", JSON.stringify(data));
      setSavedAddress(data);
      setIsEditing(false);
      Alert.alert("✅ Saved", "Your location and address have been saved!");
    } catch (e) {
      console.log("Error saving location:", e);
    }
  };

  const deleteLocation = async () => {
    try {
      await AsyncStorage.removeItem("userLocation");
      setSavedAddress(null);
      setNeighborhood("");
      setBuilding("");
      setEntrance("");
      setFloor("");
      setApartment("");
      setCoords(null);
      Alert.alert("🗑️ Deleted", "Your saved address has been removed.");
    } catch (e) {
      console.log("Error deleting location:", e);
    }
  };

  const editLocation = () => {
    if (savedAddress) {
      setNeighborhood(savedAddress.neighborhood);
      setBuilding(savedAddress.building);
      setEntrance(savedAddress.entrance);
      setFloor(savedAddress.floor);
      setApartment(savedAddress.apartment);
      setHouseType(savedAddress.houseType);
      setCoords(savedAddress.coords);
      setIsEditing(true);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Your Location</Text>

      {/* Get Location Button */}
      <TouchableOpacity style={styles.button} onPress={getCurrentLocation}>
        <Text style={styles.buttonText}>
          {coords
            ? `Lat: ${coords.latitude.toFixed(4)}, Lon: ${coords.longitude.toFixed(4)}`
            : "Get Current Location"}
        </Text>
      </TouchableOpacity>

      {/* Map View */}
      {coords && (
        <MapView
          style={styles.map}
          initialRegion={{
            latitude: coords.latitude,
            longitude: coords.longitude,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker coordinate={coords} title="Your Location" />
        </MapView>
      )}

      {/* House Type Toggle */}
      <View style={styles.toggle}>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            houseType === "house" && styles.activeButton,
          ]}
          onPress={() => setHouseType("house")}
        >
          <Text
            style={[
              styles.toggleText,
              houseType === "house" && styles.activeText,
            ]}
          >
            🏡 House
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleButton,
            houseType === "apartment" && styles.activeButton,
          ]}
          onPress={() => setHouseType("apartment")}
        >
          <Text
            style={[
              styles.toggleText,
              houseType === "apartment" && styles.activeText,
            ]}
          >
            🏢 Apartment
          </Text>
        </TouchableOpacity>
      </View>

      {/* Inputs */}
      <TextInput
        placeholder="Neighborhood"
        style={styles.input}
        value={neighborhood}
        onChangeText={setNeighborhood}
      />

      {houseType === "apartment" && (
        <>
          <TextInput
            placeholder="Building Number"
            style={styles.input}
            value={building}
            onChangeText={setBuilding}
          />
          <TextInput
            placeholder="Entrance Number"
            style={styles.input}
            value={entrance}
            onChangeText={setEntrance}
          />
          <TextInput
            placeholder="Floor"
            style={styles.input}
            value={floor}
            onChangeText={setFloor}
          />
        </>
      )}

      <TextInput
        placeholder="House/Apartment Number"
        style={styles.input}
        value={apartment}
        onChangeText={setApartment}
      />

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={saveLocation}>
        <Text style={styles.saveText}>
          {isEditing ? "Update Address" : "Save Address"}
        </Text>
      </TouchableOpacity>

      {/* Saved Address */}
      {savedAddress && (
        <View style={styles.savedCard}>
          <Text style={styles.savedTitle}>🏠 My Home</Text>
          <Text style={styles.savedText}>
            {savedAddress.houseType === "house" ? "House" : "Apartment"} •{" "}
            {savedAddress.neighborhood} • No: {savedAddress.apartment}
          </Text>
          {savedAddress.houseType === "apartment" && (
            <Text style={styles.savedText}>
              Building: {savedAddress.building}, Entrance: {savedAddress.entrance}, Floor:{" "}
              {savedAddress.floor}
            </Text>
          )}

          {/* Edit & Delete buttons */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#FFC107" }]}
              onPress={editLocation}
            >
              <Text style={styles.actionText}>✏️ Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: "#FF4D4D" }]}
              onPress={deleteLocation}
            >
              <Text style={styles.actionText}>🗑️ Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#fff" },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#00C897",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "#fff", fontSize: 14, fontWeight: "600" },
  map: { height: 200, borderRadius: 15, marginBottom: 20 },
  toggle: { flexDirection: "row", justifyContent: "space-around", marginBottom: 20 },
  toggleButton: {
    flex: 1,
    padding: 12,
    marginHorizontal: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },
  activeButton: { backgroundColor: "#00C897" },
  toggleText: { fontSize: 16, color: "#333" },
  activeText: { color: "#fff", fontWeight: "700" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  saveButton: {
    backgroundColor: "#00C897",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  saveText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  savedCard: {
    backgroundColor: "#f9f9f9",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
  },
  savedTitle: { fontSize: 16, fontWeight: "700", marginBottom: 5 },
  savedText: { fontSize: 14, color: "#444" },
  actions: { flexDirection: "row", marginTop: 10, justifyContent: "space-between" },
  actionBtn: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    marginHorizontal: 5,
    alignItems: "center",
  },
  actionText: { color: "#fff", fontWeight: "700" },
});
