import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  Button,
  FlatList,
  StyleSheet,
  Alert
} from "react-native";


interface Offer {
  _id: string;
  car_name: string;
  fare: string;
  car_make: string;
  Color: string;
  transmission: string;
  mileage: string;
  driver_status: boolean;
  images: { img1: string }[];
}

interface RentAllOffersProps {
  filteredOffers: Offer[];
  setSearchTerm: (value: string) => void;
}

const RentAllOffers: React.FC<RentAllOffersProps> = ({ filteredOffers, setSearchTerm }) => {
  const [selectedOffer, setSelectedOffer] = useState<Offer | any>(null);
  const [isRequested, setIsRequested] = useState(false);

  const handleCardClick = (offer: Offer) => {
    setSelectedOffer(offer);
    setIsRequested(false);
  };

  const handleCloseModal = () => {
    setSelectedOffer(null);
  };
 const handleRequestClick = async () => {
  console.log("Selected Offer Details:", selectedOffer);
    
  try {
    // Fetch user data from the API
    const token= await AsyncStorage.getItem("auth-token");
    if(token)
    {

      const response = await fetch('http://192.168.1.6:3000/api/MakeOrderFront', {
        method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'auth-token': `${await AsyncStorage.getItem('auth-token')}`, // Include JWT token from localStorage
      },
      body: JSON.stringify({
        productID: selectedOffer._id,
        type:1
      })
    });

    const data = await response.json();
    
    if (response.ok) {
      setIsRequested(data)
    } else {
      console.log("error fetching data")
    }
  }
  else{
    Alert.alert("Please Login First");
  }
  } catch (error) {
    console.log("error fetching data")
  } finally {
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Vehicles</Text>

      {filteredOffers.length > 0 ? (
        <FlatList
          data={filteredOffers}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.offerCard} onPress={() => handleCardClick(item)}>
              <Image source={{ uri: item.images[0]?.img1 || "https://via.placeholder.com/150" }} style={styles.carImage} />
              <Text style={styles.clickableName} onPress={() => setSearchTerm(item.car_name)}>
                {item.car_name}
              </Text>
              <Text>Price: {item.fare}</Text>
              {item.driver_status && <Text style={styles.driverTag}>With Driver</Text>}
            </TouchableOpacity>
          )}
        />
      ) : (
        <Text style={styles.noOffers}>No offers available</Text>
      )}

      {selectedOffer && (
        <Modal visible={true} transparent={true} animationType="slide">
          <TouchableOpacity style={styles.modal} onPress={handleCloseModal}>
            <View style={styles.modalContent}>
              <Button title="Close" onPress={handleCloseModal} />
              <Image source={{ uri: selectedOffer.images[0]?.img1 }} style={styles.carImage} />
              <Text style={styles.modalTitle}>{selectedOffer.car_name}</Text>
              <Text>Price: {selectedOffer.title}</Text>
              <Text>Description: {selectedOffer.desc}</Text>
              <Text>Special Instructions: {selectedOffer.Color}</Text>
              <Text>Description: {selectedOffer.special_instruction}</Text>
              <Text>{selectedOffer.details || "No details available"}</Text>
              <TouchableOpacity style={[styles.requestButton, isRequested && styles.requested]} onPress={handleRequestClick}>
                <Text style={styles.buttonText}>{isRequested ? "Requested" : "Request"}</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#496a8f",
    borderRadius:20,
    marginBottom:20,
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    marginBottom: 20,
    textAlign: "center",
    textTransform: "uppercase",
  },
  offerCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    elevation: 6,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    marginBottom: 15,
    maxWidth: 300,
  },
  offerCardHovered: {
    transform: [{ scale: 1.1 }],
    shadowOpacity: 0.25,
  },
  carImage: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
    resizeMode: "cover",
  },
  clickableName: {
    color: "#0078ff",
    textDecorationLine: "underline",
    fontWeight: "bold",
    fontSize: 18,
  },
  driverTag: {
    backgroundColor: "red",
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
    padding: 5,
    borderRadius: 5,
    marginTop: 5,
  },
  modal: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: 400,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  requestButton: {
    backgroundColor: "red",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 10,
  },
  requested: {
    backgroundColor: "green",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  noOffers: {
    textAlign: "center",
    fontSize: 16,
    color: "gray",
  },
});

export default RentAllOffers;
