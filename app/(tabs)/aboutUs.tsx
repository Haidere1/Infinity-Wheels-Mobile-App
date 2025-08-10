import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

// Import local images
const polaroidImages = [
  { src: require('../Components/images/photo1.jpg'), caption: 'Polaroid 1' },
  { src: require('../Components/images/photo2.jpg'), caption: 'Polaroid 2' },
  { src: require('../Components/images/photo3.jpg'), caption: 'Polaroid 3' },
  { src: require('../Components/images/photo4.jpg'), caption: 'Polaroid 4' },
  { src: require('../Components/images/photo5.jpg'), caption: 'Polaroid 6' }
];

const AboutUs = () => {
  return (
    <ScrollView contentContainerStyle={styles.aboutussection}>
      <View style={styles.aboutUsContent}>
        <Text style={styles.aboutUsHeading}>About Us</Text>
        <Text style={styles.aboutUsText}>
          <Text style={styles.highlightText}>OWN WHEELS</Text>:
          Is dedicated to providing a wide range of vehicle rental options for every need.
          Whether you’re looking for a self-drive rental, a driver-driven car, or special wedding and protocol services,
          we are here to deliver an exceptional experience. Our goal is to provide <Text>convenience, reliability, and flexibility</Text> in your travel.
        </Text>
      </View>
      
      <View style={styles.polaroidGallery}>
        {polaroidImages.map((image, index) => (
          <View key={index} style={styles.polaroid}>
            <Image source={image.src} style={styles.polaroidImg} />
            <Text style={styles.polaroidCaption}>{image.caption}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  aboutussection: {

    position: 'relative',
    padding: 10,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100%',
  },
  aboutUsContent: {
    display:'flex',
    maxWidth: 800,
    width: '100%',
    padding: 10,
    textAlign: 'center',
    justifyContent:"center",
    alignItems:"center",
    borderRadius:20,
    borderWidth:2,
    borderColor:"#ffff"
  },
  aboutUsHeading: {
    fontSize: 35,
    color: '#ffffff',
    marginBottom: 20,
    fontFamily: 'Cinzel',
    letterSpacing: 2,
  },
  aboutUsText: {
    fontSize: 18,
    lineHeight: 20,
    fontFamily: 'Arial',
    fontWeight: '300',
    color: '#ffffff',
    width: 200,
   
    
  
  },
  highlightText: {

    fontWeight: 'bold',
    color: 'rgb(188, 188, 188)',
    
  },
  polaroidGallery: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 50,
  },
  polaroid: {
    width: 200,
    height: 300,
    backgroundColor: '#f1f1f1',
    alignItems: 'center',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 4,
    elevation: 5,
  },
  polaroidImg: {
    width: '100%',
    height: '100%',
  },
  polaroidCaption: {
    position: 'absolute',
    bottom: 10,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    padding: 5,
    borderRadius: 5,
    textAlign: 'center',
  },
  content:
  {

  }
});

export default AboutUs;