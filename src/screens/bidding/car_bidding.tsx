import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  CarBidding: {
    car: {
      id: string;
      title: string;
      subtitle: string;
      info: string;
      time: string;
      imageSource: any;
      price: string;
    };
  };
};

type BiddingRouteProp = RouteProp<RootStackParamList, "CarBidding">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CarBidding: React.FC = () => {
  const route = useRoute<BiddingRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { car } = route.params;

  const initialPrice = parseInt(car.price.replace(/,/g, ""), 10) || 0;
  const [currentPrice, setCurrentPrice] = useState(initialPrice);

  const handleBidIncrease = () => {
    const newPrice = currentPrice + 2000;
    setCurrentPrice(newPrice);
    Alert.alert("✅ Bid Updated", `New bid price: ₹${newPrice.toLocaleString()}`);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.header}>Car Bidding Page</Text>

        <Image source={car.imageSource} style={styles.carImage} />

        <Text style={styles.title}>{car.title}</Text>
        <Text style={styles.subtitle}>{car.subtitle}</Text>
        <Text style={styles.info}>{car.info}</Text>

        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Current Bid Price:</Text>
          <Text style={styles.priceValue}>₹{currentPrice.toLocaleString()}</Text>
        </View>

        {currentPrice > 100000 ? (
          <TouchableOpacity
            style={styles.bidButton}
            onPress={handleBidIncrease}
          >
            <Text style={styles.bidButtonText}>Bid +2000</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.disabledText}>
            ⚠️ Price is below ₹1,00,000. Bidding not allowed.
          </Text>
        )}

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default CarBidding;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, alignItems: "center", padding: 20 },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  carImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    borderRadius: 10,
    marginBottom: 10,
  },
  title: { fontSize: 18, fontWeight: "700" },
  subtitle: { fontSize: 14, color: "#555" },
  info: { fontSize: 12, color: "#888", marginBottom: 10 },
  priceBox: { alignItems: "center", marginVertical: 20 },
  priceLabel: { fontSize: 16, color: "#333" },
  priceValue: { fontSize: 26, fontWeight: "700", color: "#007bff" },
  bidButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 8,
    width: "60%",
    alignItems: "center",
  },
  bidButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  disabledText: { color: "#d32f2f", fontSize: 14, textAlign: "center" },
  backButton: { marginTop: 20 },
  backText: { color: "#007bff", fontWeight: "700", fontSize: 16 },
});
