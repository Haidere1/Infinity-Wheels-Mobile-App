import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, ScrollView, Alert, Modal, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AdminProfile = () => {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    CNIC: "",
    phone_number: ""
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [updateRes, setUpdateRes] = useState("");

  const handleChange = (field, value) => {
    setCustomer({ ...customer, [field]: value });
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = await AsyncStorage.getItem('auth-token');
        const response = await fetch('http://192.168.1.6:3000/api/getUser', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token,
          },
        });
        const data = await response.json();
        if (response.ok) {
          setCustomer(data);
        } else {
          Alert.alert('Error', 'Failed to fetch user data');
        }
      } catch (error) {
        Alert.alert('Error', 'Error fetching data');
      }
    };

    fetchUserData();
  }, []);

  const handleSaveChanges = async () => {
    setIsEditing(false);
    try {
      const token = await AsyncStorage.getItem('auth-token');
      const response = await fetch('http://192.168.1.6:3000/api/updataUser', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': token,
        },
        body: JSON.stringify(customer),
      });

      const data = await response.json();
      if (response.ok) {
        setUpdateRes(data.success || 'Profile updated successfully!');
      } else {
        setUpdateRes(data.error || 'Something went wrong.');
      }
      Alert.alert('Success', updateRes);
    } catch (err) {
      Alert.alert('Error', 'An error occurred while updating the profile.');
    }
  };

  const handleDeleteAccount = () => {
    setIsModalOpen(true);
  };

  const handleConfirmDelete = () => {
    setIsModalOpen(false);
    Alert.alert('Account Deleted', `CNIC No: ${customer.CNIC}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileHeader}>
        <Image source={{ uri: 'https://via.placeholder.com/120' }} style={styles.profileIcon} />
        <Text style={styles.customerName}>{customer.name}</Text>
      </View>

      <View style={styles.profileDetails}>
        <View style={styles.profileRow}>
          <Text style={styles.fieldName}>Name:</Text>
          {isEditing ? (
            <TextInput style={styles.inputField} value={customer.name} onChangeText={(text) => handleChange('name', text)} />
          ) : (
            <Text style={styles.fieldValue}>{customer.name}</Text>
          )}
        </View>

        <View style={styles.profileRow}>
          <Text style={styles.fieldName}>Phone Number:</Text>
          {isEditing ? (
            <TextInput style={styles.inputField} value={customer.phone_number} onChangeText={(text) => handleChange('phone_number', text)} />
          ) : (
            <Text style={styles.fieldValue}>{customer.phone_number}</Text>
          )}
        </View>

        <View style={styles.profileRow}>
          <Text style={styles.fieldName}>ID Card:</Text>
          {isEditing ? (
            <TextInput style={styles.inputField} value={customer.CNIC} onChangeText={(text) => handleChange('CNIC', text)} />
          ) : (
            <Text style={styles.fieldValue}>{customer.CNIC}</Text>
          )}
        </View>

        <View style={styles.profileRow}>
          <Text style={styles.fieldName}>Email:</Text>
          {isEditing ? (
            <TextInput style={styles.inputField} value={customer.email} onChangeText={(text) => handleChange('email', text)} />
          ) : (
            <Text style={styles.fieldValue}>{customer.email}</Text>
          )}
        </View>
      </View>

      <View style={styles.profileActions}>
        {isEditing ? (
          <TouchableOpacity style={[styles.profileButton, styles.save]} onPress={handleSaveChanges}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.profileButton, styles.edit]} onPress={() => setIsEditing(true)}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={[styles.profileButton, styles.delete]} onPress={handleDeleteAccount}>
          <Text style={styles.buttonText}>Delete Account</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={isModalOpen} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalText}>Are you sure you want to delete your account?</Text>
            <View style={styles.modalActions}>
              <TouchableOpacity style={[styles.profileButton, styles.delete]} onPress={handleConfirmDelete}>
                <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.profileButton, styles.cancel]} onPress={() => setIsModalOpen(false)}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor:"#2c3e50",
    flexGrow: 1,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: '#ddd',
  },
  customerName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  profileDetails: {
    width: '100%',
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  fieldName: {
    fontWeight: 'bold',
    color: 'white',
  },
  fieldValue: {
    color: 'white',
  },
  inputField: {
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 5,
    flex: 1,
  },
  profileActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  profileButton: {
    padding: 10,
    borderRadius: 8,
  },
  edit: { backgroundColor: '#4CAF50' },
  save: { backgroundColor: '#007BFF' },
  delete: { backgroundColor: '#FF4D4D' },
  buttonText: { color: 'white', fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: '#fff', padding: 20, borderRadius: 10 },
  modalText: { fontSize: 18, marginBottom: 20 },
  modalActions: { flexDirection: 'row', justifyContent: 'space-between' },
  cancel: { backgroundColor: '#555' },
});

export default AdminProfile;
