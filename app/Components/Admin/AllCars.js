import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AllCars = ({ searchQuery }) => {
  const [cars, setCars] = useState([]);
  const [deals, setDeals] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [carToDelete, setCarToDelete] = useState(null);
  
  const [editedCar, setEditedCar] = useState({
    reg_plate: "",
    car_make: "",
    Color: "",
    transmission: "",
  });

  useEffect(() => {
    const fetchRequests = async () => {
      const token = await AsyncStorage.getItem("auth-token");
      try {
        const response = await fetch("http://192.168.1.6:3000/api/orderReq", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
            "options": "all_cars",
          },
        });

        if (!response.ok) {
          console.error("Failed to fetch order requests");
          return;
        }

        const data = await response.json();
        setCars(data.data.rentData);
        setDeals(data.data.dealsData);
      } catch (error) {
        console.error("Error fetching order requests:", error);
      }
    };
    fetchRequests();
  }, []);

  const handleDelete = (car) => {
    setCarToDelete(car);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    try {
      const token = await AsyncStorage.getItem("auth-token");
      await fetch(`http://192.168.1.6:3000/api/delallCars?_id=${carToDelete._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });
    } catch (error) {
      console.log("Failed to delete");
    }
    setIsDeleteModalOpen(false);
  };

  const filteredCars = cars.filter((car) => {
    return (
      car.car_make.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.reg_plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.Color.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.transmission.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.car_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Registered Cars</Text>
      <FlatList
        data={filteredCars}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.images[0].img1 }} style={styles.carImage} />
            <Text>{item.car_name}</Text>
            <Text>Car No: {item.reg_plate}</Text>
            <View style={styles.buttonContainer}>
              <TouchableOpacity onPress={() => handleDelete(item)} style={styles.deleteBtn}>
                <Text>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <Modal visible={isDeleteModalOpen} transparent={true}>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <Text>Are you sure you want to delete?</Text>
            <TouchableOpacity onPress={confirmDelete} style={styles.confirmDeleteBtn}>
              <Text>Yes, Delete</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setIsDeleteModalOpen(false)} style={styles.cancelBtn}>
              <Text>No, Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor:"#2c3e50" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: { padding: 10, marginVertical: 10, backgroundColor: "rgba(252, 252, 252, 0.84)",borderRadius:20 },
  carImage: { width: "100%", height: 150, resizeMode: "cover" },
  buttonContainer: { flexDirection: "row", marginTop: 10 },
  deleteBtn: { padding: 10, backgroundColor: "red", marginRight: 5 },
  modal: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { padding: 20, backgroundColor: "white", borderRadius: 10 },
  confirmDeleteBtn: { padding: 10, backgroundColor: "red", marginTop: 10 },
  cancelBtn: { padding: 10, backgroundColor: "gray", marginTop: 10 },
});

export default AllCars;
