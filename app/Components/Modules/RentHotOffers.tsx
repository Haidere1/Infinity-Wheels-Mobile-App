import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
} from "react-native";

// Define the type for a single offer
interface Offer {
  id: number;
  name: string;
  price: string;
//   image: string;
  model: number;
  colour: string;
  transmission: string;
  mileage: string;
  details?: string;
}

// Define the props type for the component
interface RentHotOffersProps {
  offers: Offer[];
}

const RentHotOffers: React.FC<RentHotOffersProps> = ({ offers }) => {
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [isRequested, setIsRequested] = useState<boolean>(false);

  const handleCardClick = (offer: Offer) => {
    setSelectedOffer(offer);
    setIsRequested(false);
  };

  const handleCloseModal = () => {
    setSelectedOffer(null);
  };

  const handleRequestClick = () => {
    setIsRequested(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hot Offers</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {offers.slice(0, 3).map((offer) => (
          <TouchableOpacity
            key={offer.id}
            style={styles.offerCard}
            onPress={() => handleCardClick(offer)}
          >
            {/* <Image source={{ uri: offer.image }} style={styles.carImage} /> */}
            <Text style={styles.offerName}>{offer.name}</Text>
            <Text style={styles.offerPrice}>Price: {offer.price}</Text>
            <View style={styles.hotTag}>
              <Text style={styles.hotTagText}>Hot</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal for viewing vehicle details */}
      <Modal visible={!!selectedOffer} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeButton} onPress={handleCloseModal}>
              <Text style={styles.closeText}>&times;</Text>
            </TouchableOpacity>
            {selectedOffer && (
              <>
                {/* <Image source={{ uri: selectedOffer.image }} style={styles.carImage} /> */}
                <Text style={styles.modalTitle}>{selectedOffer.name}</Text>
                <Text style={styles.modalText}>Price: {selectedOffer.price}</Text>
                <Text style={styles.modalText}>Model: {selectedOffer.model}</Text>
                <Text style={styles.modalText}>Colour: {selectedOffer.colour}</Text>
                <Text style={styles.modalText}>Transmission: {selectedOffer.transmission}</Text>
                <Text style={styles.modalText}>Mileage: {selectedOffer.mileage}</Text>
                <Text style={styles.modalText}>
                  {selectedOffer.details || "No details available"}
                </Text>
                <TouchableOpacity
                  style={[styles.requestButton, isRequested && styles.requestedButton]}
                  onPress={handleRequestClick}
                >
                  <Text style={styles.requestButtonText}>
                    {isRequested ? "Requested" : "Request"}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default RentHotOffers;

// 🛠 Styles
const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: "#496a8f",
    borderRadius:20,
  },
  title: {
    fontSize: 22,
    color:"#ffff",
    fontWeight: "bold",
    marginBottom: 10,
  },
  offerCard: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 10,
    marginRight: 10,
    alignItems: "center",
    width: 200,
  },
  carImage: {
    width: 150,
    height: 100,
    borderRadius: 8,
  },
  offerName: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
  },
  offerPrice: {
    fontSize: 14,
    color: "#555",
  },
  hotTag: {
    backgroundColor: "red",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
    marginTop: 5,
  },
  hotTagText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    width: "90%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
  },
  closeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#888",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  modalText: {
    fontSize: 14,
    color: "#333",
    marginVertical: 2,
  },
  requestButton: {
    marginTop: 10,
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  requestedButton: {
    backgroundColor: "#28a745",
  },
  requestButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
