import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  Modal,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ChatArea from "./ChatArea"; // Import Chat Component
import PendingOrders from "./PendingDisplay"; // Import Pending Orders Component

const Pending = () => {
  const [dealOrders, setDealOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [chatCustomer, setChatCustomer] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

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

        if (!response.ok) {
          console.error("Failed to fetch order requests");
          return;
        }

        const data = await response.json();

        

        const { orders, rents } = data.data;

        const combinedData = orders.map((order) => {
          const rentDetails = rents.find((rent) => rent._id === order.productID);
          return {
            ...order,
            car_name: rentDetails?.car_name || "Unknown Car",
            reg_plate: rentDetails?.reg_plate || "N/A",
            images: rentDetails?.images || ["https://via.placeholder.com/500"],
          };
        });

        const filteredData = combinedData.filter(
          (data) =>
            (data.order_type === 1 || data.order_type === 2 || data.order_type === 0) &&
            data.money_status === "Pending"
        );

        setDealOrders(filteredData);
      } catch (error) {
        console.error("Error fetching order requests:", error);
      }
    };

    fetchRequests();
  }, []);

  const handleMarkAsPaid = (order) => {
    setSelectedOrder(order);
    setShowAlert(true);
  };

  const confirmMarkAsPaid = async () => {
    try {
      const response = await fetch(
        `http://192.168.1.6:3000/api/money_status?_id=${selectedOrder._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            "auth-token": await AsyncStorage.getItem("auth-token"),
          },
          body: JSON.stringify({
            status: "Paid",
            order_type: 0,
          }),
        }
      );

      if (response.ok) {
        Alert.alert("Success", "Order marked as paid successfully.");
      } else {
        const data = await response.json();
        Alert.alert("Error", data.message || "Failed to update order status.");
      }
    } catch (error) {
      console.error("Error:", error);
    }

    setShowAlert(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Pending Orders</Text>

      <FlatList
        data={dealOrders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.carName}>{item.car_name}</Text>
              <Text style={styles.pendingTag}>{item.money_status}</Text>
            </View>
            <Image source={{ uri: item.images[0] }} style={styles.carImage} />

            <View style={styles.orderDetails}>
              <Text>
                <Text style={styles.bold}>Customer:</Text> {item.userName}
              </Text>
              <Text>
                <Text style={styles.bold}>Rental Period:</Text> {item.StartDate} to {item.EndDate}
              </Text>
              <Text>
                <Text style={styles.bold}>Completion Date:</Text> {item.EndDate}
              </Text>
            </View>

            {item.money_status === "Pending" && (
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.markAsPaidBtn} onPress={() => handleMarkAsPaid(item)}>
                  <Text style={styles.buttonText}>Mark as Paid</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.chatBtn}
                  onPress={() => {
                    setChatCustomer(item.userName);
                    setIsChatOpen(true);
                  }}
                >
                  <Text style={styles.buttonText}>Chat with {item.userName}</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />

      {/* Confirmation Alert */}
      <Modal visible={showAlert} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Confirm Payment</Text>
            <Text>
              Are you sure you want to mark the order for <Text style={styles.bold}>{selectedOrder?.car_name}</Text> as paid?
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.confirmBtn} onPress={confirmMarkAsPaid}>
                <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAlert(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Chat Modal */}
      <Modal visible={isChatOpen} transparent animationType="slide">
        <ChatArea customerName={chatCustomer} onBack={() => setIsChatOpen(false)} />
      </Modal>

      <PendingOrders />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  orderCard: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  carName: {
    fontSize: 18,
    fontWeight: "bold",
  },
  pendingTag: {
    backgroundColor: "orange",
    padding: 5,
    borderRadius: 5,
  },
  carImage: {
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  orderDetails: {
    marginBottom: 10,
  },
  bold: {
    fontWeight: "bold",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  markAsPaidBtn: {
    backgroundColor: "green",
    padding: 10,
    borderRadius: 5,
  },
  chatBtn: {
    backgroundColor: "#007BFF",
    padding: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "90%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
});

export default Pending;
