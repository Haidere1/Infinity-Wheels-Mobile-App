import React, { useState, useEffect } from "react";
import { View, ScrollView, Alert, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import SearchBar from "./SearchBar";
import HotOffers from "./HotOffers";
import AllOffers from "./AllOffers";
// import CustomDemands from "./CustomDemands";



const Marriage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [mtitle] = useState("Marriage Packages");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [customDemand, setCustomDemand] = useState("");
  const [filteredOffers, setFilteredOffers] = useState([]); // To store filtered offers

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token"); // Use AsyncStorage instead of localStorage
        if (!token) {
          console.warn("No auth token found");
          return;
        }

        const response = await fetch("http://192.168.1.6:3000/api/viewDeals", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token, // Include JWT token from AsyncStorage
            options: "all",
          },
        });

        const data = await response.json();

        if (response.ok) {
          const filteredData = data.all_quotation.filter(
            (data) => data.type_deal === "marriage"
          );
          setFilteredOffers(filteredData);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const [offers] = useState([
    {
      id: 1,
      name: "HONDA CIVIC 2024",
      image: "",
      price: "Rps 5000/day",
      availableFrom: "2024-12-01",
      availableTo: "2024-12-15",
      quantity: "4",
      model: 2024,
      colour: "white",
      transmission: "auto",
      mileage: "50,000 kms",
    },
    {
      id: 2,
      name: "Toyota Prado 2023",
      image: "Prado",
      price: "Rps 12000/day",
      availableFrom: "2024-12-10",
      availableTo: "2024-12-20",
      quantity: "2",
      model: 2023,
      colour: "black",
      transmission: "auto",
      mileage: "70,000 kms",
    },
  ]);

  const handleSubmitDemand = () => {
    Alert.alert("Demand Submitted", `Demand: ${customDemand}`);
    setCustomDemand("");
  };

  return (
    <View style={styles.container}>
      
      <ScrollView>
        <SearchBar
          title={mtitle}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          cars={filteredOffers} // Pass offers array here
        />
        <AllOffers filteredOffers={filteredOffers} setSearchTerm={setSearchTerm} />
        <HotOffers offers={offers} />
      </ScrollView>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2c3e50",
  },
});

export default Marriage;
