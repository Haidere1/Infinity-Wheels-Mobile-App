import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';

const UploadCar = () => {
  const [carDetails, setCarDetails] = useState({
    name: '',
    price: '',
    model: '',
    reg: '',
    transmission: '',
    mileage: '',
    color: '',
  });

  const [images, setImages] = useState([]);

  const handleInputChange = (name, value) => {
    setCarDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleImageUpload = async () => {
    if (images.length >= 3) {
      Alert.alert('Error', 'You can only upload up to 3 images.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setImages([...images, result.uri]);
    }
  };

  const handleSubmit = async () => {
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image.');
      return;
    }

    const payload = {
      car_name: carDetails.name,
      fare: carDetails.price,
      car_make: carDetails.model,
      reg_plate: carDetails.reg,
      transmission: carDetails.transmission,
      mileage: carDetails.mileage,
      Color: carDetails.color,
      images: images,
    };

    try {
      const response = await fetch('http://192.168.1.6:3000/api/uploadRent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      Alert.alert('Success', 'Car uploaded successfully!');
      setCarDetails({
        name: '',
        price: '',
        model: '',
        reg: '',
        transmission: '',
        mileage: '',
        color: '',
      });
      setImages([]);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to upload car. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upload Your Car for Rent</Text>
      <TextInput placeholder="Car Name" style={styles.input} value={carDetails.name} onChangeText={(text) => handleInputChange('name', text)} />
      <TextInput placeholder="Price (RS/Day)" style={styles.input} keyboardType="numeric" value={carDetails.price} onChangeText={(text) => handleInputChange('price', text)} />
      <TextInput placeholder="Model" style={styles.input} value={carDetails.model} onChangeText={(text) => handleInputChange('model', text)} />
      <TextInput placeholder="Reg-Plate" style={styles.input} value={carDetails.reg} onChangeText={(text) => handleInputChange('reg', text)} />
      <Picker selectedValue={carDetails.transmission} onValueChange={(value) => handleInputChange('transmission', value)} style={styles.picker}>
        <Picker.Item label="Select Transmission" value="" />
        <Picker.Item label="Manual" value="Manual" />
        <Picker.Item label="Automatic" value="Automatic" />
      </Picker>
      <TextInput placeholder="Mileage" style={styles.input} value={carDetails.mileage} onChangeText={(text) => handleInputChange('mileage', text)} />
      <TextInput placeholder="Color" style={styles.input} value={carDetails.color} onChangeText={(text) => handleInputChange('color', text)} />
      <TouchableOpacity style={styles.uploadBtn} onPress={handleImageUpload}>
        <Text style={styles.uploadBtnText}>Upload Car Images (Max 3)</Text>
      </TouchableOpacity>
      {images.length > 0 && (
        <View style={styles.imagePreviewContainer}>
          {images.map((image, index) => (
            <Image key={index} source={{ uri: image }} style={styles.imagePreview} />
          ))}
        </View>
      )}
      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitBtnText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#421846',
    borderRadius: 8,
    margin: 20,
  },
  heading: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  picker: {
    backgroundColor: 'white',
    marginBottom: 10,
  },
  uploadBtn: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  uploadBtnText: {
    color: 'white',
  },
  submitBtn: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitBtnText: {
    color: 'white',
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  imagePreview: {
    width: 80,
    height: 80,
    marginRight: 5,
    borderRadius: 5,
  },
});

export default UploadCar;
