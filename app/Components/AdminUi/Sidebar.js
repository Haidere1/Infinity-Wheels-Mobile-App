import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, Animated } from 'react-native';
import logo00 from '../images/logo00.png'; // Ensure the image is placed inside 'assets' folder

const Sidebar = ({ setActiveComponent }) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const slideAnim = useState(new Animated.Value(-250))[0];

  const toggleSidebar = () => {
    Animated.timing(slideAnim, {
      toValue: isCollapsed ? 0 : -250,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <TouchableOpacity style={styles.toggleButton} onPress={toggleSidebar}>
        <Text style={styles.toggleText}>{isCollapsed ? '☰' : '✖'}</Text>
      </TouchableOpacity>
      <Animated.View style={[styles.sidebar, { left: slideAnim }]}> 
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image source={logo00} style={styles.logo} resizeMode='contain' />
        </View>
        
        {/* Navigation Links */}
        <View style={styles.navLinks}>
          {[
            { name: 'Dashboard' },
            { name: 'Admin', label: 'Edit Admin' },
            { name: 'Clients' },
            { name: 'AllCars', label: 'All Cars' },
            { name: 'History' },
            { name: 'PendingPayments', label: 'Pending Payments' }
          ].map((item, index) => (
            <TouchableOpacity key={index} onPress={() => setActiveComponent(item.name)}>
              <Text style={styles.linkText}>{item.label || item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  sidebar: {
    zIndex:15,
    position: 'absolute',
    left: -250,
    top: 0,
    width: 250,
    backgroundColor: 'rgba(126, 192, 218, 0.86)',
    padding: 20,
    height: '100%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  toggleButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    backgroundColor: '#333',
    padding: 10,
    borderRadius: 5,
    zIndex: 20,
  },
  toggleText: {
    color: '#fff',
    fontSize: 18,
  },
  logoContainer: {
    height: 150,
    justifyContent: 'center',
    alignItems: 'flex-start',
    borderRadius:20
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius:20,
  },
  navLinks: {
    marginTop: 20,
  },
  linkText: {
    fontSize: 18,
    paddingVertical: 10,
    color: 'white',
    fontWeight: 'bold',
  },
});

export default Sidebar;
