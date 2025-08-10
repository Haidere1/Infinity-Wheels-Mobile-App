import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Link, router } from 'expo-router';

// Import screens
import Profile from './Profile';
import OrderRequests from './OrderRequest';
import ChangePassword from './ChangePassword';
import PendingOrders from './PendingDisplay';
import CompletedOrders from './Co';
import RequestedCars from './RequestedCars';
import YourCars from './your-cars';

const Dashboard = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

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
          setUserEmail(data.email);
          setUserName(data.name);
        }
      } catch (error) {
        console.log('Error fetching user data:', error);
      }
    };

    fetchUserData();
  }, []);

  const handleSignOut = async () => {
    await AsyncStorage.removeItem('auth-token');
  
  };

  const renderContent = () => {
    switch (selectedOption) {
      case 'profile':
        return <Profile />;
      case 'orderRequests':
        return <OrderRequests />;
      case 'pendingOrders':
        return <PendingOrders />;
      case 'completedOrders':
        return <CompletedOrders />;
      case 'requestedCars':
        return <RequestedCars />;
      case 'yourCars':
        return <YourCars />;
      case 'changePassword':
        return <ChangePassword />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* Navbar */}
      <View style={styles.navbar}>
        <View style={styles.logoContainer}>
          <Image source={require('../images/logo1.png')} style={styles.logo} />
          <Text style={styles.logoText}>OWN WHEELS</Text>
        </View>
        <TouchableOpacity onPress={() => setSelectedOption(selectedOption === 'profile' ? null : 'profile')}>
          <Image source={require('../images/profile.jpg')} style={styles.profileIcon} />
        </TouchableOpacity>
      </View>

      {/* Sidebar Options */}
      <ScrollView style={styles.sidebar}>
        {[
          { key: 'profile', label: 'Profile' },
          { key: 'requestedCars', label: 'Requested Cars' },
          { key: 'yourCars', label: 'Your Cars' },
          { key: 'orderRequests', label: 'Order Requests' },
          { key: 'pendingOrders', label: 'In Progress Orders' },
          { key: 'completedOrders', label: 'Completed Orders' },
          { key: 'changePassword', label: 'Change Password' },
        ].map(({ key, label }) => (
          <View key={key}>
            <TouchableOpacity
              onPress={() => setSelectedOption(selectedOption === key ? null : key)}
              style={[styles.menuItem, selectedOption === key && styles.activeMenuItem]}
            >
              <Text style={styles.menuText}>{label}</Text>
            </TouchableOpacity>
            {selectedOption === key && <View style={styles.content}>{renderContent()}</View>}
          </View>
        ))}
        <TouchableOpacity onPress={handleSignOut} style={[styles.menuItem, styles.signOut]}>
          <Link href="/(tabs)">
          <Text style={styles.menuText}>Sign Out</Text>
          </Link>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  navbar: {
    height: 100,
    backgroundColor: '#2c3e50',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderColor: 'white',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 50,
    height: 50,
    marginRight: 10,
  },
  logoText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  sidebar: {
    width: '100%',
    backgroundColor: '#2c3e50',
    paddingVertical: 10,
  },
  menuItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'white',
  },
  activeMenuItem: {
    backgroundColor: 'rgb(138, 198, 201)',
  },
  menuText: {
    color: 'white',
    fontSize: 16,
  },
  signOut: {
    backgroundColor: '#2c3e50',
    marginTop: 10,
  },
  content: {
    padding: 10,
    backgroundColor: '#2c3e50',
    marginBottom: 5,
  },
});
