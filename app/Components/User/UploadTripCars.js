import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, Alert, StyleSheet, TouchableOpacity } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const UploadTripCars = () => {
  const [carDetails, setCarDetails] = useState({
    title: '',
    desc: '',
    driver: '',
    special_instruction: '',
    price: '',
  });
  const [images, setImages] = useState([]);

  const handleInputChange = (name, value) => {
    setCarDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleImageUpload = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      if (result.assets.length + images.length > 3) {
        Alert.alert('Error', 'You can only upload up to 3 images.');
        return;
      }
      setImages([...images, ...result.assets.map(asset => asset.uri)]);
    }
  };

  const handleSubmit = async () => {
    if (images.length === 0) {
      Alert.alert('Error', 'Please upload at least one image.');
      return;
    }

    const formattedImages = {
      img1: images[0] || null,
      img2: images[1] || null,
      img3: images[2] || null,
    };

    const payload = {
      ...carDetails,
      images: formattedImages,
      type_deal: "trip",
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

      if (response.ok) {
        setCarDetails({ title: '', desc: '', driver: '', special_instruction: '', price: '' });
        setImages([]);
        Alert.alert('Success', 'Uploaded successfully!');
      } else {
        throw new Error('Upload failed');
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to upload car. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Upload Your Car for Rent</Text>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={carDetails.title}
        onChangeText={(value) => handleInputChange('title', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Description"
        multiline
        value={carDetails.desc}
        onChangeText={(value) => handleInputChange('desc', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Driver Availability"
        value={carDetails.driver}
        onChangeText={(value) => handleInputChange('driver', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Special Instructions"
        multiline
        value={carDetails.special_instruction}
        onChangeText={(value) => handleInputChange('special_instruction', value)}
      />
      <TextInput
        style={styles.input}
        placeholder="Price (RS/Day)"
        keyboardType="numeric"
        value={carDetails.price}
        onChangeText={(value) => handleInputChange('price', value)}
      />
      <TouchableOpacity style={styles.uploadButton} onPress={handleImageUpload}>
        <Text style={styles.buttonText}>Upload Car Images (Max 3)</Text>
      </TouchableOpacity>
      <View style={styles.imagePreviewContainer}>
        {images.map((image, index) => (
          <Image key={index} source={{ uri: image }} style={styles.imagePreview} />
        ))}
      </View>
      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit</Text>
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
    elevation: 5,
  },
  heading: {
    textAlign: 'center',
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  uploadButton: {
    backgroundColor: '#888787',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  imagePreview: {
    width: 100,
    height: 100,
    marginRight: 10,
    borderRadius: 5,
  },
  submitButton: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
});

export default UploadTripCars;
