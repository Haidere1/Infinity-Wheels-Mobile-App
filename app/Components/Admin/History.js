import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, Modal, TouchableOpacity, ScrollView, Button, StyleSheet } from 'react-native';

const History = () => {
  const [sampleHistory, setSampleHistory] = useState([]);
  const [rent, setRent] = useState([]);
  const [deals, setDeals] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token");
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
        const filteredData = data.data.all_order.filter((item) => item.Status === "Accepted");
        setSampleHistory(filteredData);
        setRent(data.data.rentData);
        setDeals(data.data.dealsData);
      } catch (error) {
        console.error('Error fetching order requests:', error);
      }
    };

    fetchRequests();
  }, []);

  const openModal = (record, matchingDealsData, matchingRentData, index) => {
    setSelectedRecord({ ...record, ...matchingDealsData, ...matchingRentData });
    setCurrentImageIndex(index);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedRecord(null);
    setCurrentImageIndex(0);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Rental History</Text>
      {sampleHistory.length > 0 ? (
        <FlatList
          data={sampleHistory}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => {
            const matchingRentData = rent.find((r) => r._id === item.productID);
            const matchingDealsData = deals.find((d) => d._id === item.productID);

            return (
              <View style={styles.card}>
                <TouchableOpacity onPress={() => openModal(item, matchingDealsData, matchingRentData, 0)}>
                  <Image
                    source={{ uri: matchingRentData?.images[0]?.img1 || matchingDealsData?.images[0]?.img1 }}
                    style={styles.image}
                  />
                </TouchableOpacity>
                <Text style={styles.name}>{matchingRentData?.car_name || matchingDealsData?.title}</Text>
                <Text>{matchingRentData ? `Car No: ${matchingRentData.reg_plate}` : `Description: ${matchingDealsData?.desc}`}</Text>
                <Text>Customer: {matchingRentData?.UserName || matchingDealsData?.UserName}</Text>
                <Text>Rental Period: {formatDate(item.StartDate)} to {formatDate(item.EndDate)}</Text>
                <Text>Completion Date: {formatDate(item.EndDate)}</Text>
                <Text>{matchingRentData ? `Color: ${matchingRentData.Color}` : `Special Instruction: ${matchingDealsData?.special_instruction}`}</Text>
                <Text>{matchingRentData ? `Transmission: ${matchingRentData.transmission}` : `Package Type: ${matchingDealsData?.type_deal}`}</Text>
                <Button title={item.Status} color="blue" />
              </View>
            );
          }}
        />
      ) : (
        <Text style={{color:"white"}}>No history records found.</Text>
      )}

      {modalVisible && selectedRecord && (
        <Modal transparent={true} animationType="slide" visible={modalVisible}>
          <View style={styles.modalContainer}>
            <TouchableOpacity onPress={closeModal} style={styles.closeButton}>
              <Text style={styles.closeText}>✖</Text>
            </TouchableOpacity>
            <Image source={{ uri: selectedRecord.images[0]?.img1 }} style={styles.modalImage} />
            <Text style={styles.modalTitle}>{selectedRecord.car_name || selectedRecord.title}</Text>
            <Text>Customer: {selectedRecord.UserName}</Text>
            <Text>Rental Period: {formatDate(selectedRecord.StartDate)} to {formatDate(selectedRecord.EndDate)}</Text>
            <Text>Completion Date: {formatDate(selectedRecord.EndDate)}</Text>
            <Text>{selectedRecord.Color ? `Color: ${selectedRecord.Color}` : `Special Instruction: ${selectedRecord.special_instruction}`}</Text>
            <Text>{selectedRecord.transmission ? `Transmission: ${selectedRecord.transmission}` : `Package Type: ${selectedRecord.type_deal}`}</Text>
            <Text>Status: {selectedRecord.Status}</Text>
          </View>
        </Modal>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color:"white" },
  card: { backgroundColor: '#f8f8f8', padding: 15, borderRadius: 10, marginBottom: 15 },
  image: { width: '100%', height: 200, borderRadius: 10 },
  name: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
  modalContainer: { flex: 1, backgroundColor: 'white', padding: 20, justifyContent: 'center' },
  closeButton: { position: 'absolute', top: 10, right: 10 },
  closeText: { fontSize: 24, color: 'red' },
  modalImage: { width: '100%', height: 250, borderRadius: 10, marginBottom: 20 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
});

export default History;
