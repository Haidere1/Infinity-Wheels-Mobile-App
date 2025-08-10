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
import ChatArea from "./ChatArea";

const RentDisplay = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatCustomer, setChatCustomer] = useState("");
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token");

        const response = await fetch("http://192.168.1.6:3000/api/orderRent", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
          },
        });

        const data = await response.json();
        if (response.ok) {
          const { orders, rents } = data.data;

          const combinedRequests = orders.map((order) => {
            const rentDetails = rents.find((rent) => rent._id === order.productID);
            return {
              ...order,
              car_name: rentDetails?.car_name || "Unknown Car",
              reg_plate: rentDetails?.reg_plate || "N/A",
              images: rentDetails?.images || [require("../images/logo00.png")],
            };
          });

          const filteredRequests = combinedRequests.filter(
            (data) => data.order_type === 1 || data.order_type === 2 || data.order_type === 0
          );

          setRequests(filteredRequests);
        }
      } catch (error) {
        console.error("Error fetching order requests:", error.message);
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
          body: JSON.stringify({ status: "Deny", order_type: 2 }),
        }
      );

      if (response.ok) {
        Alert.alert("Success", "Order denied.");
        setModalOpen(false);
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
        {requests.length > 0 ? (
          requests.map((request) => (
            <View key={request._id} style={styles.requestCard}>
              <Text style={[styles.statusLabel, styles[request.Status.toLowerCase()]]}>
                {request.Status}
              </Text>
              
                <Image source={{ uri:request.images[0]?.[`img${currentImageIndex + 1}`] }} style={styles.carImage} />
              

              <View style={styles.requestDetails}>
                <Text style={styles.carName}>{request.car_name}</Text>
                <Text>Car No: {request.reg_plate}</Text>
                <Text>Requested by: {request.userName}</Text>
                <Text>Rental Period: {request.StartDate} to {request.EndDate}</Text>
              </View>

              <View style={styles.requestActions}>
                {request.Status === "Pending" && (
                  <>
                    <TouchableOpacity
                      style={styles.acceptBtn}
                      onPress={() => handleAccept(request._id)}
                    >
                      <Text style={styles.buttonText}>Accept</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.denyBtn}
                      onPress={() => handleDeny(request._id)}
                    >
                      <Text style={styles.buttonText}>Deny</Text>
                    </TouchableOpacity>
                  </>
                )}
                {request.Status === "Accepted" && (
                  <>
                    <TouchableOpacity
                      style={styles.acceptBtn}
                      onPress={() => handleChatClick(request._id)}
                    >
                      <Text style={styles.buttonText}>Chat with {}</Text>
                    </TouchableOpacity>
                    
                  </>
                )}

              </View>
            </View>
          ))
        ) : (
          <Text style={styles.noRequests}>No new requests.</Text>
        )}
      </ScrollView>

      {modalOpen && selectedRequest && (
  <Modal visible={modalOpen} transparent animationType="slide">
    <View style={styles.modalOverlay}>
      <View style={styles.modalContent}>
        <TouchableOpacity style={styles.closeModal} onPress={closeModal}>
          <Text style={styles.closeText}>&times;</Text>
        </TouchableOpacity>

        <Text style={[styles.statusLabelModal, styles[selectedRequest.Status.toLowerCase()]]}>
          {selectedRequest.Status}
        </Text>

        <View style={styles.imageContainer}>
          <TouchableOpacity
            style={styles.prevBtn}
            onPress={prevImage}
            disabled={currentImageIndex === 0}
          >
            <Text style={styles.navText}>&lt;</Text>
          </TouchableOpacity>

          <Image
            source={{ uri: selectedRequest.images[0]?.[`img${currentImageIndex + 1}`] }}
            style={styles.modalImage}
          />

          <TouchableOpacity
            style={styles.nextBtn}
            onPress={nextImage}
            disabled={currentImageIndex === selectedRequest.images.length - 1}
          >
            <Text style={styles.navText}>&gt;</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.modalDetails}>
          <Text style={styles.carTitle}>{selectedRequest.car_name}</Text>
          <Text>Car No: {selectedRequest.reg_plate}</Text>
          <Text>Requested by: {selectedRequest.userName}</Text>
          <Text>
            Rental Period: {selectedRequest.StartDate} to {selectedRequest.EndDate}
          </Text>

          <View style={styles.modalActions}>
            {selectedRequest.Status === "Pending" && (
              <>
                <TouchableOpacity
                  style={styles.acceptBtn}
                  onPress={() => handleAccept(selectedRequest._id)}
                >
                  <Text style={styles.buttonText}>Accept</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.denyBtn}
                  onPress={() => handleDeny(selectedRequest._id)}
                >
                  <Text style={styles.buttonText}>Deny</Text>
                </TouchableOpacity>
              </>
            )}
            {selectedRequest.Status === "Accepted" && (
              <TouchableOpacity
                style={styles.chatBtn}
                onPress={() => handleChatClick(selectedRequest.userName)}
              >
                <Text style={styles.buttonText}>Chat with {selectedRequest.userName}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </View>
  </Modal>
)}

{isChatOpen && (
  <View style={styles.chatContainer}>
    <ChatArea customerName={chatCustomer} onBack={handleBackFromChat} />
  </View>
)}

    </View>
  );
};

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
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  noRequests: {
    color: "red",
    textAlign: "center",
  },
  
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalContent: {
      width: "90%",
      backgroundColor: "#fff",
      borderRadius: 10,
      padding: 20,
      alignItems: "center",
    },
    closeModal: {
      position: "absolute",
      top: 10,
      right: 10,
      padding: 10,
    },
    closeText: {
      fontSize: 24,
      fontWeight: "bold",
    },
    statusLabelModal: {
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 10,
    },
    imageContainer: {
      flexDirection: "row",
      alignItems: "center",
    },
    modalImage: {
      width: 300,
      height: 200,
      resizeMode: "contain",
    },
    navText: {
      fontSize: 24,
      fontWeight: "bold",
      color: "#000",
    },
    modalDetails: {
      marginTop: 15,
      alignItems: "center",
    },
    carTitle: {
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 5,
    },
    modalActions: {
      flexDirection: "row",
      marginTop: 10,
    },
    acceptBtn: {
      backgroundColor: "green",
      padding: 10,
      marginHorizontal: 5,
      borderRadius: 5,
    },
    denyBtn: {
      backgroundColor: "red",
      padding: 10,
      marginHorizontal: 5,
      borderRadius: 5,
    },
    chatBtn: {
      backgroundColor: "#007BFF",
      padding: 10,
      borderRadius: 5,
    },
    buttonText: {
      color: "white",
      fontWeight: "bold",
    },
  
  
});

export default RentDisplay;
