import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Href, Link } from 'expo-router';

interface Service {
  id: number;
  title: string;
  description: string;
  image: any;
  link: Href;
}

const servicesList: Service[] = [
  {
    id: 1,
    title: 'Self-Drive Rentals / Rent with Driver',
    description: 'Choose from a wide range of vehicles and drive yourself or have a luxury ride with our drivers.',
    image: require('../images/self.png'),
    link: '/Components/Modules/RentIt' as const, // Navigate to 'Main' screen
  },
  {
    id: 2,
    title: 'Trips and Tourage',
    description: 'Highly maintained vehicles for comfortable trips and travel',
    image: require('../images/trips.png'),
    link: '/Components/Modules/TripFront' as const,
  },
  {
    id: 3,
    title: 'Wedding Packages',
    description: 'Customizable vehicle convoys for special events.',
    image: require('../images/marriage.png'),
    link: '/Components/Modules/MarriageOffers' as const,
  },
  {
    id: 4,
    title: 'Protocol Services',
    description: 'High-profile protocol and security services.',
    image: require('../images/protocol.png'),
    link: '/Components/Modules/Prpage' as const,
  },
];

const Services: React.FC = () => {
  

  return (
    <ScrollView style={styles.servicesSection}>
      <Text style={styles.title}>Services</Text>
      <View style={styles.servicesContainer} >
        {servicesList.map((service) => (
          <TouchableOpacity
            key={service.id}
            style={styles.serviceBox}
          >
            
            
            <Text style={styles.serviceTitle}><Link href={service.link}>{service.title}</Link></Text>
            <Image source={service.image} style={styles.serviceImage} />
            <Text style={styles.description}>{service.description}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  servicesSection: {
    flex: 1,
    backgroundColor: "#2c3e50",
    paddingTop: 50,
   
    
  },
  title: {
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'serif',
    textTransform: 'uppercase',
    letterSpacing: 2,
    color: 'white',
    borderWidth:2,
    borderRadius:20,
    borderColor:"#ffff"
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 20,
  },
  serviceBox: {
    backgroundColor: '#f1f1f1',
    padding: 20,
    borderRadius: 10,
    width: 250,
    shadowColor: 'white',
    shadowOpacity: 0.2,
    shadowOffset: { width: 2, height: 2 },
    shadowRadius: 4,
    elevation: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  serviceTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000',
    marginBottom: 10,
    padding: 10,
    borderColor: '#000',
    borderWidth: 2,
    borderRadius: 5,
    backgroundColor: '#ffffff',
  },
  description: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  serviceImage: {
    width: 200,
    height: 100,
    marginBottom: 15,
    borderRadius: 5,
  },
});

export default Services;
