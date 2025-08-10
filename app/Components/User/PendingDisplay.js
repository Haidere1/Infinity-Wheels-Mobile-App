import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, FlatList, Modal, Alert, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import ChatArea from './ChatArea';

const PendingOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [chatCustomer, setChatCustomer] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  useEffect(() => {
    const fetchRequests = async () => {
      const token = await AsyncStorage.getItem('auth-token');
      try {
        const response = await fetch('http://192.168.1.6:3000/api/orderRent', {
          method:'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token,
          },
        });
        
        const data = await response.json();
console.log("API Response:", data); 

if (!data || !data.data) {
  console.error("Invalid API response format:", data);
  return;
}

const { orders, rents } = data.data; 

        const combinedRequests = orders.map(order => {
          const rentDetails = rents.find(rent => rent._id === order.productID);
          return {
            ...order,
            car_name: rentDetails?.car_name || 'Unknown Car',
            reg_plate: rentDetails?.reg_plate || 'N/A',
            images: rentDetails?.images || [{ img1: '' }],
          };
        });
        
        const filteredRequests = combinedRequests.filter(
          data => data.order_type === 1 || data.order_type === 2 || data.order_type === 0
        );
        setOrders(filteredRequests);
      } catch (error) {
        console.error('Error fetching orders:', error);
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
      const token = await AsyncStorage.getItem('auth-token');
      await fetch(`http://192.168.1.6:3000/api/money_status?_id=${selectedOrder._id}`, {
        method: 'PUT',
        status: 'Paid',
        order_type: 0,
      }, {
        headers: { 'auth-token': token },
      });
      setShowAlert(false);
    } catch (error) {
      console.error('Error updating order status:', error);
    }
  };

  const handleChatClick = (customerName) => {
    setChatCustomer(customerName);
    setIsChatOpen(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pending Orders</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Text style={styles.carName}>{item.car_name}</Text>
            <Image source={{ uri: item.images[0].img1 }} style={styles.carImage} />
            <Text><Text style={styles.bold}>Customer:</Text> {item.userName}</Text>
            <Text><Text style={styles.bold}>Rental Period:</Text> {new Date(item.StartDate).toDateString()} - {new Date(item.EndDate).toDateString()}</Text>
            <Text><Text style={styles.bold}>Completion Date:</Text> {new Date(item.EndDate).toDateString()}</Text>
            {item.money_status === 'Pending' && (
              <View style={styles.buttonContainer}>
                <TouchableOpacity style={styles.payButton} onPress={() => handleMarkAsPaid(item)}>
                  <Text style={styles.buttonText}>Mark as Paid</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.chatButton} onPress={() => handleChatClick(item.userName)}>
                  <Text style={styles.buttonText}>Chat</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        )}
      />

      <Modal visible={showAlert} transparent animationType="fade">
        <View style={styles.alertOverlay}>
          <View style={styles.alertBox}>
            <Text>Confirm Payment for {selectedOrder?.car_name}?</Text>
            <View style={styles.alertButtons}>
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

      <Modal visible={isChatOpen} animationType="slide">
        <ChatArea customerName={chatCustomer} onBack={() => setIsChatOpen(false)} />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  orderCard: { backgroundColor: '#fff', padding: 15, marginBottom: 10, borderRadius: 10, elevation: 5 },
  carName: { fontSize: 18, fontWeight: 'bold' },
  carImage: { width: '100%', height: 150, borderRadius: 10, marginVertical: 10 },
  bold: { fontWeight: 'bold' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  payButton: { backgroundColor: '#4caf50', padding: 10, borderRadius: 5 },
  chatButton: { backgroundColor: '#007bff', padding: 10, borderRadius: 5 },
  buttonText: { color: 'white', textAlign: 'center' },
  alertOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  alertBox: { backgroundColor: 'white', padding: 20, borderRadius: 10, width: 300, alignItems: 'center' },
  alertButtons: { flexDirection: 'row', marginTop: 10 },
  confirmBtn: { backgroundColor: 'green', padding: 10, borderRadius: 5, marginRight: 10 },
  cancelBtn: { backgroundColor: 'red', padding: 10, borderRadius: 5 },
});

export default PendingOrders;
