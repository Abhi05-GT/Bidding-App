import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  SafeAreaView,
  Modal,
  Platform,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useWebSocket } from "../../utility/WebSocketConnection";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import DateTimePicker from "@react-native-community/datetimepicker";
import { RootStackParamList } from "../../components/appnavigator";
import car_inspection from "./car_inspection";

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  SignUp: undefined;
  Bidding: {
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

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const HomeScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"LIVE" | "OCB">("LIVE");
  const { liveCars, getLiveCars } = useWebSocket();
  const navigation = useNavigation<NavigationProp>();

  // Modal states
  const [activeCar, setActiveCar] = useState<any>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [setPrice, setSetPrice] = useState("");
  const [setTime, setSetTime] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<"date" | "time">("time");
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    getLiveCars();
  }, [getLiveCars]);

  const bannerImageSource = require("../../assets/images/car2.png");

  const handleCarPress = (carDetails: any) => {
    const carData = { id: `car_${Date.now()}`, ...carDetails };
    setActiveCar(carData);
    setSetPrice(carData.price || "");
    setSetTime(carData.time || "");
    setModalVisible(true);
  };

  const onDateTimeChange = (_event: any, selected?: Date) => {
    if (selected) {
      setShowPicker(Platform.OS === "ios");
      setSelectedDate(selected);

      // Format time as HH:MM:SS
      const hours = selected.getHours().toString().padStart(2, "0");
      const minutes = selected.getMinutes().toString().padStart(2, "0");
      const seconds = selected.getSeconds().toString().padStart(2, "0");
      setSetTime(`${hours}:${minutes}:${seconds}`);
    } else {
      setShowPicker(false);
    }
  };

  const renderCarCard = (car: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleCarPress(car)}
      activeOpacity={0.9}
    >
      <Image
        source={
          car.imageUrl
            ? { uri: car.imageUrl }
            : car.imageSource || require("../../assets/images/car1.png")
        }
        style={styles.carImage}
      />
      <TouchableOpacity style={styles.heartIcon}>
        <Ionicons name="heart-outline" size={24} color="#fff" />
      </TouchableOpacity>

      {car.isScrap && (
        <View style={styles.scrapBadge}>
          <Text style={styles.scrapText}>SCRAP CAR</Text>
        </View>
      )}

      <View style={styles.cardDetails}>
        <View style={styles.locationRow}>
          <MaterialCommunityIcons name="map-marker" size={14} color="#555" />
          <Text style={styles.locationTextSmall}>
            {car.city || "Mumbai"} • {car.rtoCode || "MH-01"}
          </Text>
        </View>
        <View style={styles.carHeaderRow}>
          <Text style={styles.carTitle}>
            {car.make || car.title} {car.model || ""}
          </Text>
        </View>
        <Text style={styles.carSubtitle}>
          {car.variant || car.subtitle || ""}
        </Text>
        <Text style={styles.carInfo}>
          {car.kmsDriven || ""} {car.kmsDriven ? "km" : ""} •{" "}
          {car.owner || ""} {car.owner ? "owner" : ""} •{" "}
          {car.fuelType || ""} {car.info || ""}
        </Text>

        <View style={styles.bidSection}>
          <Text style={styles.highestBid}>Set Price</Text>
          <View style={styles.timerContainer}>
            {(car.time || car.remainingTime || "00:00:00")
              .split(":")
              .map((value: string, index: number) => (
                <React.Fragment key={index}>
                  <View style={styles.timerBox}>
                    <Text style={styles.highestBidValue}>{value}</Text>
                  </View>
                  {index <
                    (car.time?.split(":").length ||
                      car.remainingTime?.split(":").length ||
                      3) -
                      1 && (
                    <Text style={styles.timerSeparator}>:</Text>
                  )}
                </React.Fragment>
              ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderTab = (tabName: "LIVE" | "OCB", count: number) => {
    const isActive = activeTab === tabName;
    return (
      <TouchableOpacity
        style={styles.tabContainer}
        onPress={() => setActiveTab(tabName)}
        activeOpacity={0.8}
      >
        <Text style={styles.tabText}>{tabName}</Text>
        <Text
          style={[
            styles.tabText,
            isActive ? styles.liveCount : styles.defaultCount,
          ]}
        >
          {count}
        </Text>
        {isActive && <View style={styles.activeTabIndicator} />}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appContainer}>
        {/* Header */}
        <View style={styles.topBar}>
          <TouchableOpacity style={styles.location}>
            <MaterialCommunityIcons
              name="map-marker"
              size={16}
              color="#888"
              style={{ marginRight: 2 }}
            />
            <Text style={styles.rtoText}>RTO</Text>
            <Text style={styles.locationText}>MH</Text>
            <Ionicons name="chevron-down-outline" size={16} color="#000" />
          </TouchableOpacity>

          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color="#aaa" />
            <TextInput
              style={styles.searchInput}
              placeholder="Make, model, year, Appt. id"
              placeholderTextColor="#aaa"
            />
          </View>

          <TouchableOpacity style={styles.buyBasicButton}>
            <Text style={styles.buyBasicText}>Buy{"\n"}Basic</Text>
          </TouchableOpacity>
        </View>

        {/* Scroll content */}
        <ScrollView style={styles.scrollViewContent}>
          <View style={styles.tabs}>
            {renderTab("LIVE", (liveCars?.length || 0) + 2)}
            {renderTab("OCB", 443)}
          </View>

          {/* Banner */}
          <View style={styles.banner}>
            <View>
              <Text style={styles.bannerTitle}>New launch</Text>
              <Text style={styles.bannerDesc}>
                Get used car loan for your customers{"\n"}Instant valuation |
                100% digital
              </Text>
              <TouchableOpacity style={styles.exploreBtn}>
                <Text style={styles.exploreText}>Explore →</Text>
              </TouchableOpacity>
            </View>
            <Image source={bannerImageSource} style={styles.bannerImage} />
          </View>

          {/* Car list */}
          <Text style={styles.liveCarsHeader}>Live cars</Text>

          {liveCars && liveCars.length > 0 ? (
            liveCars.map((car, index) => (
              <View key={index}>{renderCarCard(car)}</View>
            ))
          ) : (
            <Text style={{ padding: 10, color: "#555" }}>
              No live cars available
            </Text>
          )}

          {/* Static Cars */}
          {renderCarCard({
            title: "2005 Maruti 800",
            subtitle: "AC",
            info: "71,076 km • 1st owner • Petrol",
            price: "85,000",
            imageSource: require("../../assets/images/car1.png"),
            isScrap: true,
          })}

          {renderCarCard({
            title: "2019 Honda City",
            subtitle: "VX MT",
            info: "25,000 km • 2nd owner • Diesel",
            price: "5,50,000",
            imageSource: require("../../assets/images/car3.png"),
          })}

          <View style={{ height: 100 }} />
        </ScrollView>
      </View>

      {/* Modal for Price & DateTime */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            {activeCar && (
              <>
                <Image
                  source={activeCar.imageSource}
                  style={styles.modalImage}
                />
                <Text style={styles.modalTitle}>{activeCar.title}</Text>
                <Text style={styles.modalSubtitle}>{activeCar.subtitle}</Text>
                <Text style={styles.modalInfo}>{activeCar.info}</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Set Price"
                  value={setPrice}
                  keyboardType="numeric"
                  onChangeText={setSetPrice}
                />

                {/* DateTime Picker */}
                <TouchableOpacity
                  onPress={() => {
                    setPickerMode("time");
                    setShowPicker(true);
                  }}
                  style={styles.input}
                >
                  <Text style={{ color: setTime ? "#000" : "#aaa" }}>
                    {setTime || "Select Time"}
                  </Text>
                </TouchableOpacity>

                {showPicker && (
                  <DateTimePicker
                    value={selectedDate}
                    mode={pickerMode}
                    is24Hour={true}
                    display="spinner"
                    onChange={onDateTimeChange}
                  />
                )}

                <View style={styles.modalButtons}>
                  <TouchableOpacity
                    style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                    onPress={() => setModalVisible(false)}
                  >
                    <Text style={styles.btnText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.modalBtn, { backgroundColor: "#ff6b35" }]}
                    onPress={() => {
                      setModalVisible(false);
                      const updatedCar = {
                        ...activeCar,
                        price: setPrice,
                        time: setTime,
                      };
                      navigation.navigate("CarInspection", { car: updatedCar });
                    }}
                  >
                    <Text style={styles.btnText}>Go to Inspector</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

// Keep your same styles
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  appContainer: { flex: 1 },
  scrollViewContent: { flex: 1 },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    paddingRight: 5,
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  location: { flexDirection: "row", alignItems: "center" },
  rtoText: { fontSize: 14, color: "#888", marginRight: 2 },
  locationText: { fontSize: 16, fontWeight: "700", marginHorizontal: 2 },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginHorizontal: 10,
    alignItems: "center",
    height: 36,
  },
  searchInput: { flex: 1, fontSize: 14, marginLeft: 5, paddingVertical: 0 },
  buyBasicButton: {
    backgroundColor: "#7b3aed",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    alignItems: "center",
  },
  buyBasicText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 10,
    lineHeight: 12,
    textAlign: "center",
  },
  tabs: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#eee" },
  tabContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    position: "relative",
  },
  tabText: { fontSize: 14, fontWeight: "500", color: "#555" },
  defaultCount: { color: "#555", fontWeight: "500", marginLeft: 4 },
  liveCount: { color: "#d32f2f", fontWeight: "700", marginLeft: 4 },
  activeTabIndicator: {
    position: "absolute",
    bottom: -1,
    left: "25%",
    right: "25%",
    height: 3,
    backgroundColor: "#007bff",
  },
  banner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginHorizontal: 10,
    marginTop: 10,
    backgroundColor: "#2f5c9e",
    borderRadius: 8,
    padding: 15,
    overflow: "hidden",
  },
  bannerTitle: { color: "#fff", fontWeight: "700", marginBottom: 5, fontSize: 12 },
  bannerDesc: { color: "#fff", fontSize: 13, marginBottom: 10, lineHeight: 18 },
  exploreBtn: {
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  exploreText: { color: "#2f5c9e", fontWeight: "600", fontSize: 14 },
  bannerImage: {
    width: 100,
    height: 70,
    resizeMode: "contain",
    position: "absolute",
    right: 0,
    bottom: 0,
  },
  filterSort: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  filterButton: { flexDirection: "row", alignItems: "center" },
  sortButton: { flexDirection: "row", alignItems: "center" },
  filterText: { fontSize: 14, fontWeight: "500", marginLeft: 5 },
  tagsRow: { paddingVertical: 10, paddingHorizontal: 5 },
  tagBtn: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginHorizontal: 5,
    backgroundColor: "#fff",
    height: 30,
    justifyContent: "center",
  },
  tagText: { fontSize: 12, color: "#333", fontWeight: "500" },
  liveCarsHeader: {
    fontSize: 18,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 5,
  },
  card: {
    backgroundColor: "#fff",
    margin: 10,
    marginTop: 5,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  carImage: { width: "100%", height: 200, resizeMode: "cover" },
  heartIcon: { position: "absolute", top: 10, right: 10, padding: 5 },
  scrapBadge: {
    position: "absolute",
    top: 15,
    left: 10,
    backgroundColor: "#d32f2f",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  scrapText: { color: "#fff", fontSize: 10, fontWeight: "bold" },
  cardDetails: { padding: 10, paddingBottom: 0 },
  locationRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  locationTextSmall: { fontSize: 12, color: "#555" },
  carHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  carTitle: { fontSize: 18, fontWeight: "700" },
  engineTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  engineText: { fontSize: 10, fontWeight: "700", color: "#555" },
  carSubtitle: { fontSize: 14, color: "#555", marginTop: 2 },
  carInfo: { fontSize: 12, color: "#777", marginTop: 4 },
  bidSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 10,
  },
  highestBid: { fontSize: 14, fontWeight: "500", color: "#333" },
  highestBidValue: { fontSize: 16, fontWeight: "bold", color: "#d32f2f" },
  timerContainer: { flexDirection: "row", alignItems: "center" },
  timerBox: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  timerSeparator: {
    fontSize: 16,
    fontWeight: "bold",
    marginHorizontal: 2,
    color: "#333",
  },
  warningFixedContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#d32f2f",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },
  warningIconText: { flexDirection: "row", alignItems: "center", flex: 1 },
  warningText: { color: "#fff", fontSize: 12, flex: 1, lineHeight: 16 },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 20,
  },
  modalBox: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 20,
    width: "100%",
    maxWidth: 400,
  },
  modalImage: { width: "100%", height: 150, resizeMode: "contain", marginBottom: 10 },
  modalTitle: { fontSize: 18, fontWeight: "700" },
  modalSubtitle: { fontSize: 14, color: "#666", marginBottom: 5 },
  modalInfo: { fontSize: 12, color: "#888", marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 8,
    marginVertical: 5,
  },
  modalButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 10 },
  modalBtn: {
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontWeight: "600" },
});

