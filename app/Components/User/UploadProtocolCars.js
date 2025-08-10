import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert, StyleSheet} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';

const UploadProtocolCars = () => {
  const [carDetails, setCarDetails] = useState({
    title: '',
    desc: '',
    driver: '',
    special_instruction: '',
    price: '',
  });
  
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);

  // Handle input changes
  const handleInputChange = (name, value) => {
    setCarDetails(prevDetails => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  // Handle image upload
  const handleImageUpload = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      if (images.length + result.assets.length > 3) {
        setError('You can only upload up to 3 images.');
        return;
      }
      setImages([...images, ...result.assets.map(asset => asset.uri)]);
      setError(null);
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (images.length === 0) {
      setError('Please upload at least one image.');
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
      type_deal: "protocol",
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

      setCarDetails({ title: '', desc: '', driver: '', special_instruction: '', price: '' });
      setImages([]);
      Alert.alert('Success', 'Uploaded successfully!');
    } catch (err) {
      console.error(err);
      setError('Failed to upload car. Please try again.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Upload Your Car for Rent</Text>
      <TextInput
        placeholder="Title"
        value={carDetails.title}
        onChangeText={value => handleInputChange('title', value)}
        style={styles.input}
      />
      <TextInput
        placeholder="Description"
        value={carDetails.desc}
        onChangeText={value => handleInputChange('desc', value)}
        style={[styles.input, styles.textArea]}
        multiline
      />
      <Picker
        selectedValue={carDetails.driver}
        onValueChange={value => handleInputChange('driver', value)}
        style={styles.input}
      >
        <Picker.Item label="Select Driver Availability" value="" />
        <Picker.Item label="Available" value="Available" />
        <Picker.Item label="Not Available" value="Not Available" />
      </Picker>
      <TextInput
        placeholder="Special Instructions"
        value={carDetails.special_instruction}
        onChangeText={value => handleInputChange('special_instruction', value)}
        style={[styles.input, styles.textArea]}
        multiline
      />
      <TextInput
        placeholder="Price (RS/Day)"
        value={carDetails.price}
        onChangeText={value => handleInputChange('price', value)}
        style={styles.input}
        keyboardType="numeric"
      />
      <TouchableOpacity onPress={handleImageUpload} style={styles.uploadButton}>
        <Text style={styles.uploadText}>Upload Car Images (Max 3)</Text>
      </TouchableOpacity>
      {error && <Text style={styles.error}>{error}</Text>}
      {images.length > 0 && (
        <View style={styles.imagePreviewContainer}>
          {images.map((image, index) => (
            <Image key={index} source={{ uri: image }} style={styles.imagePreview} />
          ))}
        </View>
      )}
      <TouchableOpacity onPress={handleSubmit} style={styles.submitButton}>
        <Text style={styles.submitText}>Submit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#2c3e50',
    borderRadius: 8,
  },
  heading: {
    textAlign: 'center',
    fontSize: 24,
    color: '#ffffff',
    marginBottom: 20,
  },
  input: {
    backgroundColor: '#ffffff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  textArea: {
    height: 80,
  },
  uploadButton: {
    backgroundColor: '#888787',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  uploadText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  imagePreviewContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  imagePreview: {
    width: 100,
    height: 100,
    borderRadius: 5,
  },
  submitButton: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});

export default UploadProtocolCars;
