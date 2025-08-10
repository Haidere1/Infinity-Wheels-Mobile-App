import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { ResizeMode, Video } from 'expo-av';

import { Link } from 'expo-router';
import Services from './Services';
import Partners from './Partners';
const Hero: React.FC = () => {
 

 

  return (
    <ScrollView style={styles.herosection}>
      <View style={styles.heromedia}>
        <Video
          source={require('../images/video.mp4')} // Place the video in the 'assets' folder
          style={styles.herovideo}
          shouldPlay
          isLooping
          isMuted
          resizeMode={ResizeMode.COVER}
        />
      </View>
      <View style={styles.herocontent}>
        <Text style={styles.title}>Explore the Best Car Rental Services with OWN WHEELS</Text>
        <Text style={styles.description}>Your journey starts here. Rent your car now!</Text>
        <TouchableOpacity style={styles.rentbtn}>
        <Link href='/Components/Modules/RentIt'>
          <Text style={styles.rentbtnText}>  Rent Now</Text>
        </Link>
        </TouchableOpacity>
      </View>
      <Services/>
      <Partners/>
      
      
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  herosection: {
   backgroundColor:'black',
   
   
  },
  heromedia: {
    width: '100%',
    height: 200,
  },
  herovideo: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  herocontent: {
    width: '70%',
    paddingLeft: 30,
  },
  title: {
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  description: {
    fontSize: 18,
    color: 'white',
    marginBottom: 30,
  },
  rentbtn: {
    backgroundColor: '#fffef9',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 5,
    alignItems: 'center',
  },
  rentbtnText: {
    fontSize: 18,
    color: 'black',
    fontWeight: 'bold',
  },
});

export default Hero;
