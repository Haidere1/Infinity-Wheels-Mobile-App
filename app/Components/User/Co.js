import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Image, Modal, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const CompletedOrders = () => {
  const [orders, setOrders] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dealCom, setDealCom] = useState([]);

//   useEffect(() => {
//     const fetchRequests = async () => {
//       try {
//         const token = await AsyncStorage.getItem('auth-token');
//         const response = await fetch('http://your-api-url.com/api/orderDealReq', {
//           method: 'GET',
//           headers: {
//             'Content-Type': 'application/json',
//             'auth-token': token,
//           },
//         });

//         if (!response.ok) {
//           console.error('Failed to fetch order requests');
//           return;
//         }

//         const data = await response.json();
//         const { orders, rents } = data.data;
        
//         const combinedData = orders.map((order) => {
//           const rentDetails = rents.find((rent) => rent._id === order.productID);
//           return {
//             ...order,
//             car_name: rentDetails?.title || 'Unknown Car',
//             reg_plate: rentDetails?.desc || 'N/A',
//             images: rentDetails?.images || [{ img1: '/default-image.jpg' }],
//           };
//         });
//         const filteredData = combinedData.filter((data) => (data.order_type === 1 || data.order_type === 2 || data.order_type === 0) && data.money_status === "Paid");
//         setDealCom(filteredData);
//       } catch (error) {
//         console.error('Error fetching order requests:', error);
//       }
//     };

//     fetchRequests();
//   }, []);

  const openModal = (order) => {
    setSelectedOrder(order);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedOrder(null);
  };

  const filteredOrders = dealCom.filter((order) =>
    order.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.car_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Completed Orders</Text>
      <TextInput
        style={styles.searchInput}
        placeholder="Search by Customer or Car Name..."
        value={searchTerm}
        onChangeText={setSearchTerm}
      />
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openModal(item)}>
            <Image source={{ uri: item.images[0].img1 }} style={styles.image} />
            <Text style={styles.carName}>{item.car_name}</Text>
            <Text>Customer: {item.userName}</Text>
            <Text>Rental Period: {formatDate(item.StartDate)} to {formatDate(item.EndDate)}</Text>
          </TouchableOpacity>
        )}
      />
      {modalVisible && selectedOrder && (
        <Modal visible={modalVisible} transparent={true}>
          <View style={styles.modalContainer}>
            <Image source={{ uri: selectedOrder.images[0].img1 }} style={styles.modalImage} />
            <Button title="Close" onPress={closeModal} />
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  header: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  searchInput: { height: 40, borderColor: '#ccc', borderWidth: 1, borderRadius: 10, paddingHorizontal: 10, marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 15, marginVertical: 5, borderRadius: 10, elevation: 3 },
  image: { width: '100%', height: 150, borderRadius: 10 },
  carName: { fontSize: 18, fontWeight: 'bold', marginTop: 5 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalImage: { width: 300, height: 300, borderRadius: 10 },
});

export default CompletedOrders;
