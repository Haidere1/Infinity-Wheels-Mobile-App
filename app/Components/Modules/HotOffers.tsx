import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

interface Offer {
  id: string;
  name: string;
  price: string;
  quantity?: string;
  image: string;
  model?: number;
  colour?: string;
  transmission?: string;
  mileage?: string;
  
}

interface HotOffersProps {
  offers: Offer[];
}

const HotOffers: React.FC<HotOffersProps> = ({ offers }) => {
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [isRequested, setIsRequested] = useState(false);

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
    <View style={styles.hotOffers}>
      <Text style={styles.title}>Hot Offers</Text>
      <ScrollView horizontal contentContainerStyle={styles.offersGrid}>
        {offers.slice(0, 3).map((offer) => (
          <TouchableOpacity
            key={offer.id}
            style={styles.offerCard}
            onPress={() => handleCardClick(offer)}
          >
            <Image source={{ uri: offer.image }} style={styles.image} />
            <Text style={styles.offerName}>{offer.name}</Text>
            <Text style={styles.offerText}>Price: {offer.price}</Text>
            {offer.quantity && <Text style={styles.offerText}>Quantity: {offer.quantity}</Text>}
            <View style={styles.hotTag}>
              <Text style={styles.hotTagText}>HOT</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal for Viewing Offer Details */}
      <Modal
        visible={!!selectedOffer}
        transparent
        animationType="fade"
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <TouchableOpacity style={styles.closeButton} onPress={handleCloseModal}>
              <Text style={styles.closeText}>&times;</Text>
            </TouchableOpacity>
            {selectedOffer && (
              <>
                <Image source={{ uri: selectedOffer.image }} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selectedOffer.name}</Text>
                <Text style={styles.modalText}>Price: {selectedOffer.price}</Text>
                {selectedOffer.model && <Text style={styles.modalText}>Model: {selectedOffer.model}</Text>}
                {selectedOffer.colour && <Text style={styles.modalText}>Colour: {selectedOffer.colour}</Text>}
                {selectedOffer.transmission && <Text style={styles.modalText}>Transmission: {selectedOffer.transmission}</Text>}
                {selectedOffer.mileage && <Text style={styles.modalText}>Mileage: {selectedOffer.mileage}</Text>}
                

                <TouchableOpacity
                  style={[styles.requestButton, isRequested && styles.requested]}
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

const styles = StyleSheet.create({
  hotOffers: {
    marginBottom: 40,
    padding: 20,
    backgroundColor: "#496a8f",
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  title: {
    
    fontSize: 32,
    fontWeight: "bold",
    color: "red",
    marginBottom: 20,
    textAlign: "center",
    textTransform: "uppercase",
  },
  offersGrid: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },
  offerCard: {
    position: "relative",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 15,
    maxWidth: 250,
    alignItems: "center",
    backgroundColor: "white",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    marginHorizontal: 10,
  },
  offerCardText: {
    textAlign: "center",
  },
  image: {
    width: 180,
    height: 120,
    borderRadius: 8,
    marginBottom: 10,
  },
  hotTag: {
    position: "absolute",
    bottom: 10,
    left: 10,
    backgroundColor: "red",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  hotTagText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  offerName: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  offerText: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 4,
  },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    width: 300,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  closeButton: {
    position: "absolute",
    top: 10,
    right: 15,
  },
  closeText: {
    fontSize: 28,
    color: "#aaa",
  },
  modalImage: {
    width: 200,
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    fontSize: 16,
    marginVertical: 4,
    textAlign: "center",
  },
  requestButton: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: "red",
    borderRadius: 5,
    alignItems: "center",
  },
  requested: {
    backgroundColor: "green",
  },
  requestButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default HotOffers;
