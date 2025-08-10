import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, Alert, TouchableOpacity, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

const UploadMarriageCar = () => {
  const navigation = useNavigation();
  const [carDetails, setCarDetails] = useState({
    title: '',
    desc: '',
    driver: '',
    special_instruction: '',
    price: '',
  });
  const [images, setImages] = useState([]);

  // Handle input change
  const handleInputChange = (name, value) => {
    setCarDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  // Handle image selection
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      base64: true,
    });

    if (!result.canceled && images.length < 3) {
      setImages([...images, `data:image/jpeg;base64,${result.assets[0].base64}`]);
    } else {
      Alert.alert('Limit Reached', 'You can only upload up to 3 images.');
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image.');
      return;
    }

    const payload = {
      ...carDetails,
      images: {
        img1: images[0] || null,
        img2: images[1] || null,
        img3: images[2] || null,
      },
      type_deal: 'marriage',
    };

    try {
      const response = await fetch('http://192.168.1.6:3000/api/makedeals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'auth-token': `${localStorage.getItem('auth-token')}`,
        },
        body: JSON.stringify(payload),
      });
      Alert.alert('Success', 'Uploaded successfully!');
      setCarDetails({
        title: '',
        desc: '',
        driver: '',
        special_instruction: '',
        price: '',
      });
      setImages([]);
    } catch (err) {
      Alert.alert('Error', 'Failed to upload car. Please try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 }}>Upload Your Car for Rent</Text>
      
      <Text>Title:</Text>
      <TextInput style={{ borderWidth: 1, padding: 10, marginBottom: 10 }} value={carDetails.title} onChangeText={(text) => handleInputChange('title', text)} />
      
      <Text>Description:</Text>
      <TextInput style={{ borderWidth: 1, padding: 10, marginBottom: 10 }} multiline value={carDetails.desc} onChangeText={(text) => handleInputChange('desc', text)} />
      
      <Text>Driver Availability:</Text>
      <Picker selectedValue={carDetails.driver} onValueChange={(value) => handleInputChange('driver', value)}>
        <Picker.Item label="Select" value="" />
        <Picker.Item label="Available" value="Available" />
        <Picker.Item label="Not Available" value="Not Available" />
      </Picker>
      
      <Text>Special Instructions:</Text>
      <TextInput style={{ borderWidth: 1, padding: 10, marginBottom: 10 }} multiline value={carDetails.special_instruction} onChangeText={(text) => handleInputChange('special_instruction', text)} />
      
      <Text>Price (RS/Day):</Text>
      <TextInput style={{ borderWidth: 1, padding: 10, marginBottom: 10 }} keyboardType="numeric" value={carDetails.price} onChangeText={(text) => handleInputChange('price', text)} />
      
      <TouchableOpacity onPress={pickImage} style={{ backgroundColor: 'black', padding: 10, borderRadius: 5, marginBottom: 10 }}>
        <Text style={{ color: 'white', textAlign: 'center' }}>Upload Car Images (Max 3)</Text>
      </TouchableOpacity>
      
      {images.length > 0 && (
        <View style={{ flexDirection: 'row', marginBottom: 10 }}>
          {images.map((image, index) => (
            <Image key={index} source={{ uri: image }} style={{ width: 100, height: 100, marginRight: 10 }} />
          ))}
        </View>
      )}
      
      <Button title="Submit" onPress={handleSubmit} />
    </ScrollView>
  );
};

export default UploadMarriageCar;
