import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import RentDisplay from "./RentDisplay";
import ChatArea from "./ChatArea";

const OrderRequests = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatCustomer, setChatCustomer] = useState("");
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token");
        const response = await fetch("http://192.168.1.6:3000/api/orderDealReq", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
          },
        });

        const data = await response.json();
        if (response.ok) {
          const { orders, rents } = data.data;

          const combinedDeals = orders.map((order) => {
            const rentDetails = rents.find((rent) => rent._id === order.productID);
            return {
              ...order,
              car_name: rentDetails?.title || "Unknown Car",
              reg_plate: rentDetails?.desc || "N/A",
              images: rentDetails?.images || [require("../images/logo00.png")],
            };
          });

          const filteredDeals = combinedDeals.filter(
            (data) => data.order_type === 1 || data.order_type === 2 || data.order_type === 0
          );
          setDeals(filteredDeals);
        }
      } catch (error) {
        console.error("Error fetching order deals:", error.message);
      }
    };

    fetchRequests();
  }, []);

  const handleAccept = async (requestId) => {
    try {
      const token = await AsyncStorage.getItem("auth-token");
      const response = await fetch(
        `http://192.168.1.6:3000/api/acceptedStatus?_id=${requestId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
          },
          body: JSON.stringify({ status: "Accepted", order_type: 0 }),
        }
      );

      if (response.ok) {
        Alert.alert("Success", "Order accepted successfully.");
        setModalOpen(false);
        setDeals(deals.filter((deal) => deal._id !== requestId)); // Remove from UI
      }
    } catch (error) {
      Alert.alert("Error", "Failed to accept order.");
    }
  };

  const handleDeny = async (requestId) => {
    try {
      const token = await AsyncStorage.getItem("auth-token");
      const response = await fetch(
        `http://192.168.1.6:3000/api/acceptedStatus?_id=${requestId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
          },
          body: JSON.stringify({ status: "Denied", order_type: 2 }),
        }
      );

      if (response.ok) {
        Alert.alert("Success", "Order denied.");
        setModalOpen(false);
        setDeals(deals.filter((deal) => deal._id !== requestId)); // Remove from UI
      }
    } catch (error) {
      Alert.alert("Error", "Failed to deny order.");
    }
  };

  const openModal = (request, index) => {
    setSelectedRequest(request);
    setCurrentImageIndex(index);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedRequest(null);
  };

  const handleChatClick = (customerName) => {
    setChatCustomer(customerName);
    setIsChatOpen(true);
  };

  const handleBackFromChat = () => {
    setIsChatOpen(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Requests</Text>

      <ScrollView>
        {deals.length > 0 ? (
          deals.map((request) => (
            <View key={request._id} style={styles.requestCard}>
              <Text style={[styles.statusLabel, styles[request.Status.toLowerCase()]]}>
                {request.Status}
              </Text>
              <TouchableOpacity onPress={() => openModal(request, 0)} style={styles.imageContainer}>
                <Image source={{ uri: request.images[0].img1 }} style={styles.carImage} />
                <Text style={{ color: "white" }}>View Details</Text>
              </TouchableOpacity>

              <View style={styles.requestDetails}>
                <Text style={styles.carName}>{request.car_name}</Text>
                <Text>Car No: {request.reg_plate}</Text>
                <Text>Requested by: {request.userName}</Text>
                <Text>Rental Period: {request.StartDate} to {request.EndDate}</Text>
              </View>

              <View style={styles.requestActions}>
                {request.Status === "Pending" && (
                  <>
                    <TouchableOpacity style={styles.acceptBtn} onPress={() => handleAccept(request._id)}>
                      <Text style={styles.buttonText}>Accept</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.denyBtn} onPress={() => handleDeny(request._id)}>
                      <Text style={styles.buttonText}>Deny</Text>
                    </TouchableOpacity>
                  </>
                )}
                {request.Status === "Accepted" && (
                  <TouchableOpacity style={styles.chatBtn} onPress={() => handleChatClick(request.userName)}>
                    <Text style={styles.buttonText}>Chat with {request.userName}</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          ))
        ) : (
          <Text style={styles.noRequests}>No new requests.</Text>
        )}
      </ScrollView>

      {/* Chat Area */}
      {isChatOpen && (
        <View style={styles.chatContainer}>
          <ChatArea customerName={chatCustomer} onBack={handleBackFromChat} />
        </View>
      )}

      <RentDisplay />
    </View>
  );
};

// ✅ Added missing styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 10,
  },
  title: {
    color: "black",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },
  requestCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  carImage: {
    width: "100%",
    height: 150,
    borderRadius: 10,
  },
  requestDetails: {
    marginTop: 10,
  },
  requestActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  acceptBtn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
  },
  denyBtn: {
    backgroundColor: "red",
    padding: 10,
    borderRadius: 5,
  },
  chatBtn: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  noRequests: {
    color: "red",
    textAlign: "center",
  },
});

export default OrderRequests;
