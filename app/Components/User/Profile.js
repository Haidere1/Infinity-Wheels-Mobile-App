import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, Alert, StyleSheet, ScrollView }
 from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomerProfile = () => {
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    CNIC: '',
    phone_number: '',
    image: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [updateRes, setUpdateRes] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = await AsyncStorage.getItem('auth-token');
        const response = await fetch('http://192.168.1.6:3000/api/getUser', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'auth-token': token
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
          'auth-token': token
        },
        body: JSON.stringify(customer),
      });

      const data = await response.json();
      if (response.ok) {
        setUpdateRes(data.success || 'Profile updated successfully!');
        Alert.alert('Success', 'Profile updated successfully!');
      } else {
        setUpdateRes(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      Alert.alert('Error', 'An error occurred while updating the profile.');
    }
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Confirm Delete',
      `Are you sure you want to delete your account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => handleConfirmDelete() },
      ]
    );
  };

  const handleConfirmDelete = () => {
    Alert.alert('Account Deleted', `Account deleted. CNIC No: ${customer.CNIC}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileHeader}>
        <Image source={{ uri: customer.image }} style={styles.profileImage} />
        <Text style={styles.customerName}>{customer.name}</Text>
      </View>

      <View style={styles.profileDetails}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Name:</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={customer.name}
              onChangeText={(text) => setCustomer({ ...customer, name: text })}
            />
          ) : (
            <Text style={styles.value}>{customer.name}</Text>
          )}
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Phone Number:</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={customer.phone_number}
              onChangeText={(text) => setCustomer({ ...customer, phone_number: text })}
            />
          ) : (
            <Text style={styles.value}>{customer.phone_number}</Text>
          )}
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>ID Card:</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={customer.CNIC}
              onChangeText={(text) => setCustomer({ ...customer, CNIC: text })}
            />
          ) : (
            <Text style={styles.value}>{customer.CNIC}</Text>
          )}
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Email:</Text>
          {isEditing ? (
            <TextInput
              style={styles.input}
              value={customer.email}
              onChangeText={(text) => setCustomer({ ...customer, email: text })}
            />
          ) : (
            <Text style={styles.value}>{customer.email}</Text>
          )}
        </View>
      </View>

      <View style={styles.profileActions}>
        {isEditing ? (
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSaveChanges}>
            <Text style={styles.buttonText}>Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.button, styles.editButton]} onPress={() => setIsEditing(true)}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={[styles.button, styles.deleteButton]} onPress={handleDeleteAccount}>
          <Text style={styles.buttonText}>Delete Account</Text>
        </TouchableOpacity>

      </View>
    </ScrollView>
  );
};

export default CustomerProfile;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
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
    marginTop: 10,
  },
  profileDetails: {
    width: '100%',
    backgroundColor: '#888787',
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  value: {
    fontSize: 16,
    color: 'white',
  },
  input: {
    backgroundColor: 'white',
    width: '50%',
    padding: 10,
    borderRadius: 5,
    fontSize: 14,
  },
  profileActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 20,
  },
  button: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  editButton: {
    backgroundColor: '#4CAF50',
  },
  saveButton: {
    backgroundColor: '#007BFF',
  },
  deleteButton: {
    backgroundColor: '#FF4D4D',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
