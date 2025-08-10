import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, TouchableOpacity, Modal, Button, TextInput, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const RequestedCars = () => {
  const [requestedCars, setRequestedCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [carToCancel, setCarToCancel] = useState(null);

  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        const token = await AsyncStorage.getItem('auth-token');
        const response = await fetch('http://192.168.1.6:3000/api/ViewOrders', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token,
          },
        });

        const data = await response.json();
        if (response.ok) {
          setRequestedCars(data.products);
        } else {
          Alert.alert("orders:", data.message);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchUserOrders();
  }, []);

  const handleCancelRequest = async (orderID) => {
    try {
      const token = await AsyncStorage.getItem('auth-token');
      const response = await fetch('http://192.168.1.6:3000/api/UpdateOrder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token,
          'user-type': '0',
        },
        body: JSON.stringify({ orderID, order_type: 4 }),
      });

      const result = await response.json();
      if (response.ok) {
        Alert.alert('Success', 'Order canceled successfully');
        setRequestedCars(requestedCars.filter(car => car.order._id !== orderID));
      } else {
        Alert.alert('Error', result.message || 'Failed to cancel the order');
      }
    } catch (error) {
      console.error('Error canceling the order:', error);
      Alert.alert('Error', 'Error canceling the order');
    }
    setShowConfirmModal(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Requested Cars</Text>
      <FlatList
        data={requestedCars}
        keyExtractor={(item) => item.order._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.product.images[0].img1 }} style={styles.image} />
            <Text style={styles.carName}>{item.product.car_name || item.product.title}</Text>
            <Text>Price: {item.product.fare || item.product.car_name}</Text>
            <TouchableOpacity style={styles.detailsBtn} onPress={() => setSelectedCar(item)}>
              <Text style={styles.btnText}>Details</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => {
              setCarToCancel(item.order._id);
              setShowConfirmModal(true);
            }}>
              <Text style={styles.btnText}>Cancel Request</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      {selectedCar && (
        <Modal visible={true} transparent={true}>
          <View style={styles.modalContainer}>
            <View style={styles.modalView}>

            <Image source={{ uri: selectedCar.product.images[0].img1 }} style={styles.modalImage} />
            <Text style={styles.modalText}>{selectedCar.product.car_name || selectedCar.product.title}</Text>
            <Text style={styles.modalText}>Model: {selectedCar.product.car_make}</Text>
            <Text style={styles.modalText}>Price: {selectedCar.product.fare || selectedCar.product.car_make}</Text>
            <Button style={styles.modalButton} title="Close" onPress={() => setSelectedCar(null)} />
          </View>
            </View>
        </Modal>
      )}
      {showConfirmModal && (
        <Modal visible={true} transparent={true}>
          <View style={styles.modalContainer}>
            <Text style={{color:'rgb(254, 16, 16)', padding:20, fontSize:16}}>Are you sure you want to cancel this request?</Text>
            <Button  title="Yes, Cancel" onPress={() => handleCancelRequest(carToCancel)} />
            <Button style={{marginTop:10,padding:10}} title="No, Keep" onPress={() => setShowConfirmModal(false)} />
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 15, marginVertical: 5, borderRadius: 10, elevation: 3 },
  image: { width: '100%', height: 150, borderRadius: 10 },
  carName: { fontSize: 18, fontWeight: 'bold', marginTop: 5 },
  detailsBtn: { backgroundColor: '#007bff', padding: 10, marginVertical: 5, borderRadius: 5, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#ff4d4d', padding: 10, borderRadius: 5, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 16 },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(245, 245, 245, 0.5)' },
  modalImage: { width: 300, height: 200, borderRadius: 10 },
  modalView:
  {
    justifyContent: 'center', alignItems: 'center',
    width:300,
    height:400,
    backgroundColor:"rgba(105, 202, 244, 0.69)",
    borderRadius:20,
    
  },
  modalText:
  {
    color:'white'
  }
});

export default RequestedCars;
