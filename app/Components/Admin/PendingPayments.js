import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

const PendingPayment = ({ searchQuery }) => {
  const [orders, setOrders] = useState([]);
  const [rent, setRent] = useState([]);
  const [deals, setDeals] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token= await AsyncStorage.getItem("auth-token")
        const response = await fetch('http://192.168.1.6:3000/api/orderReq', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token || "",
            options: 'all',
          },
        });

        if (!response.ok) {
          console.error('Failed to fetch order requests');
          return;
        }

        const data = await response.json();
        setOrders(data.data.all_order);
        setRent(data.data.rentData);
        setDeals(data.data.dealsData);
      } catch (error) {
        console.error('Error fetching order requests:', error);
      }
    };

    fetchUserData();
  }, []);

  const handleMarkAsPaid = async (orderId) => {
    try {
        const token=await AsyncStorage.getItem("auth-token");
      await fetch(`http://192.168.1.6:3000/api/money_status?_id=${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token ||"",
        },
        body: JSON.stringify({ status: 'Paid', order_type: 0 }),
      });
      Alert.alert('Success', 'Order marked as paid');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleCancelOrder = async (orderId) => {
    try {
        const token=await AsyncStorage.getItem("auth-token");
      await fetch(`http://192.168.1.6:3000/api/money_status?_id=${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token||"",
        },
        body: JSON.stringify({ status: 'Canceled', order_type: 4 }),
      });
      Alert.alert('Success', 'Order canceled');
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending Payments</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const matchingRent = rent.find((r) => r._id === item.productID);
          const matchingDeal = deals.find((d) => d._id === item.productID);

          return (
            <View style={styles.card}>
              <Image
                source={{ uri: matchingRent?.images[0]?.img1 || matchingDeal?.images[0]?.img1 }}
                style={styles.image}
              />
              <Text style={styles.cardTitle}>Order #{item._id}</Text>
              <Text>Owner: {matchingRent?.UserName || matchingDeal?.UserName}</Text>
              <Text>Car: {matchingRent?.car_name || matchingDeal?.title}</Text>
              <Text>Amount Due: {matchingRent?.fare || matchingDeal?.price}</Text>
              <Text>Due Date: {item.EndDate}</Text>

              <View style={styles.actions}>
                <TouchableOpacity onPress={() => { setSelectedOrder(item); setModalVisible(true); }} style={styles.button}>
                  <Text style={styles.buttonText}>View Details</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleMarkAsPaid(item._id)} style={styles.button}>
                  <Text style={styles.buttonText}>Mark as Paid</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleCancelOrder(item._id)} style={styles.button}>
                  <Text style={styles.buttonText}>Cancel Order</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {selectedOrder && (
        <Modal visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Order Details</Text>
            <Text>Owner: {selectedOrder.UserName}</Text>
            <Text>Amount: {selectedOrder.fare || selectedOrder.price}</Text>
            <Text>Due Date: {selectedOrder.EndDate}</Text>
            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.button}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor:"#2c3e50" },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color:"white" },
  card: { padding: 15, borderWidth: 1, borderRadius: 10, marginBottom: 10 },
  image: { width: '100%', height: 150, borderRadius: 10 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 5 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  button: { backgroundColor: '#007BFF', padding: 10, borderRadius: 5, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
});

export default PendingPayment;
