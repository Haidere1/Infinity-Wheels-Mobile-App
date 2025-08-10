import React, { useState, useEffect } from 'react';
import { View, Text, Image, Button, TouchableOpacity, Modal, TextInput, FlatList, ActivityIndicator, StyleSheet, KeyboardAvoidingView, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import UploadCars from './UploadCars';
import UploadMarriageCar from './UploadMarriageCar';
import UploadProtocolCars from './UploadProtocolCars';
import UploadTripCars from './UploadTripCars';

const UserCars = () => {
  const [carsData, setCarsData] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUpload, setCurrentUpload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = await AsyncStorage.getItem('auth-token');
        const response = await fetch('http://192.168.1.6:3000/api/viewRentAd', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token,
            'options': 'user',
          },
        });

        const data = await response.json();

        if (response.ok) {
          setCarsData(data.ads || []);
        } else {
          setError('Failed to fetch user data');
        }
      } catch (error) {
        setError('Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const openEditModal = (car) => {
    setSelectedCar(car);
    setIsEditing(true);
  };

  const closeModal = () => {
    setSelectedCar(null);
    setIsEditing(false);
  };
  const handleEditSubmit = async (updatedCar) => {
    try {
      const token = await AsyncStorage.getItem("auth-token"); 
  
      const response = await fetch("http://192.168.1.6:3000/api/updateDelRent", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token, 
          "user-type": "0",
        },
        body: JSON.stringify({
          rentId: updatedCar._id,
          ...updatedCar,
        }),
      });
  
      const data = await response.json();
      console.log("API Response:", data);
  
      if (response.ok) {
        setCarsData((prevCars) =>
          prevCars.map((car) => (car._id === updatedCar._id ? updatedCar : car))
        ); 
        closeModal(); 
      } else {
        setError(data.error || "Failed to update car");
      }
    } catch (error) {
      setError("Error updating car");
      console.error("Update Error:", error);
    }
  };
  
  

//   if (loading) return <ActivityIndicator size="large" color="#007bff" />;
//   if (error) return <Text>{error}</Text>;

  return (
    <View style={styles.container}>
      {currentUpload === null ? (
        <>
          <Text style={styles.heading}>Your Uploaded Cars</Text>
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.uploadButton} onPress={() => setCurrentUpload('car')}>
              <Text style={styles.uploadButtonText}>Upload a Vehicle</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadButton} onPress={() => setCurrentUpload('marriage')}>
              <Text style={styles.uploadButtonText}>Upload a Marriage Deal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadButton} onPress={() => setCurrentUpload('protocol')}>
              <Text style={styles.uploadButtonText}>Upload a Protocol Deal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.uploadButton} onPress={() => setCurrentUpload('trip')}>
              <Text style={styles.uploadButtonText}>Upload a Trip Deal</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            data={carsData}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => (
              <View style={styles.carCard}>
                <Image source={{ uri: item.images[0].img1 }} style={styles.carImage} />
                <Text style={styles.carTitle}>{item.name}</Text>
                <Text>Car No: {item.reg_plate}</Text>
                <Text>Price: {item.fare}</Text>
                <Text>Model: {item.car_make}</Text>
                <Text>Transmission: {item.transmission}</Text>
                <Text>Mileage: {item.mileage}</Text>
                <Text>Color: {item.Color}</Text>
                <View style={styles.actionButtons}>
                  <Button title="Edit" onPress={() => openEditModal(item)} color="#ffc107" />
                 </View>
              </View>
            )}
          />
          {selectedCar && isEditing && (
            <EditCarModal car={selectedCar} onClose={closeModal} onSubmit={handleEditSubmit} />
          )}
        </>
      ) : (
        currentUpload === 'car' ? <UploadCars onBack={() => setCurrentUpload(null)} /> :
        currentUpload === 'marriage' ? <UploadMarriageCar onBack={() => setCurrentUpload(null)} /> :
        currentUpload === 'protocol' ? <UploadProtocolCars onBack={() => setCurrentUpload(null)} /> :
        <UploadTripCars onBack={() => setCurrentUpload(null)} />
      )}
    </View>
  );
};


const EditCarModal = ({ car, onClose, onSubmit }) => {
  const [updatedCar, setUpdatedCar] = useState(car);

  const handleChange = (name, value) => {
    setUpdatedCar({ ...updatedCar, [name]: value });
  };

  const handleSubmit = () => {
    onSubmit(updatedCar);
    onClose(); // Close the modal after submitting
  };

  return (
    <Modal animationType="slide" transparent visible={true}>
      <KeyboardAvoidingView
       
        style={styles.modalOverlay}
      >
        <View style={styles.modalContent}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeText}>&times;</Text>
          </TouchableOpacity>

          <Text style={styles.title}>Edit Car Details</Text>

          <ScrollView>
            <TextInput
              style={styles.input}
              placeholder="Car Name"
              value={updatedCar.car_name}
              onChangeText={(value) => handleChange("car_name", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Price (RS/Day)"
              value={updatedCar.fare}
              keyboardType="numeric"
              onChangeText={(value) => handleChange("fare", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Model"
              value={updatedCar.car_name}
              onChangeText={(value) => handleChange("car_name", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Reg-Plate"
              value={updatedCar.reg_plate}
              onChangeText={(value) => handleChange("reg_plate", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Transmission"
              value={updatedCar.transmission}
              onChangeText={(value) => handleChange("transmission", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Mileage"
              value={updatedCar.mileage}
              keyboardType="numeric"
              onChangeText={(value) => handleChange("mileage", value)}
            />

            <TextInput
              style={styles.input}
              placeholder="Color"
              value={updatedCar.Color}
              onChangeText={(value) => handleChange("Color", value)}
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitText}>Save Changes</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  uploadButton: {
    backgroundColor: '#28a745',
    padding: 10,
    margin: 5,
    borderRadius: 5,
  },
  uploadButtonText: {
    color: 'white',
    textAlign: 'center',
  },
  carCard: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  carImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
  carTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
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
    elevation: 5,
  },
  closeBtn: {
    alignSelf: "flex-end",
  },
  closeText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "red",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 10,
    marginVertical: 5,
    color: "black",
  },
  submitBtn: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default UserCars;
