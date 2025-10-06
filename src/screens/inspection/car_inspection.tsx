import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Alert,
  SafeAreaView,
} from "react-native";
import { RouteProp, useRoute, useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type RootStackParamList = {
  CarInspection: {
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

type InspectionRouteProp = RouteProp<RootStackParamList, "CarInspection">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const CarInspection: React.FC = () => {
  const route = useRoute<InspectionRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { car } = route.params;

  const [status, setStatus] = useState<"pending" | "approved" | "rejected">(
    "pending"
  );

//   const handleApprove = () => {
//     setStatus("approved");
//     Alert.alert("Car Approved ✅", "This car has been successfully verified.");
//     navigation.goBack();
//   };

  const handleApprove = () => {
    setStatus("approved");
    Alert.alert("Car Approved ✅", "Redirecting to bidding page...");
    navigation.navigate("CarBidding", { car });
  };

  const handleReject = () => {
    setStatus("rejected");
    Alert.alert("Car Rejected ❌", "This car did not meet inspection criteria.");
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Car Inspection Report</Text>

        <Image
          source={car.imageSource}
          style={styles.carImage}
        />

        <Text style={styles.title}>{car.title}</Text>
        <Text style={styles.subtitle}>{car.subtitle}</Text>
        <Text style={styles.info}>{car.info}</Text>
        <Text style={styles.detail}>Set Price: ₹{car.price}</Text>
        <Text style={styles.detail}>Inspection Time: {car.time}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Inspection Checklist</Text>
          <View style={styles.checkItem}>
            <Text style={styles.checkText}>✅ Engine Condition: Good</Text>
          </View>
          <View style={styles.checkItem}>
            <Text style={styles.checkText}>✅ Tyres: New</Text>
          </View>
          <View style={styles.checkItem}>
            <Text style={styles.checkText}>✅ Interiors: Clean</Text>
          </View>
          <View style={styles.checkItem}>
            <Text style={styles.checkText}>✅ Paperwork: Verified</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#28a745" }]}
            onPress={handleApprove}
          >
            <Text style={styles.buttonText}>Approve</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: "#d32f2f" }]}
            onPress={handleReject}
          >
            <Text style={styles.buttonText}>Reject</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.statusText}>
          Current Status:{" "}
          <Text
            style={{
              color:
                status === "approved"
                  ? "#28a745"
                  : status === "rejected"
                  ? "#d32f2f"
                  : "#555",
              fontWeight: "700",
            }}
          >
            {status.toUpperCase()}
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CarInspection;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { padding: 20, alignItems: "center" },
  header: { fontSize: 22, fontWeight: "700", marginBottom: 10 },
  carImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 15,
    borderRadius: 10,
  },
  title: { fontSize: 18, fontWeight: "700" },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 5 },
  info: { fontSize: 12, color: "#888", marginBottom: 10 },
  detail: { fontSize: 14, fontWeight: "500", marginBottom: 4 },
  section: { width: "100%", marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: 10 },
  checkItem: {
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
    marginBottom: 5,
    width: "100%",
  },
  checkText: { fontSize: 14 },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 20,
  },
  button: {
    flex: 1,
    marginHorizontal: 10,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  statusText: { marginTop: 20, fontSize: 14, color: "#555" },
});
