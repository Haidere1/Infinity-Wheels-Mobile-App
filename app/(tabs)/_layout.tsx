  import { useState } from 'react';
  import { View, Text, Modal, TextInput, Button, TouchableOpacity, StyleSheet, Image } from 'react-native';
  import { router, Tabs } from 'expo-router';
  import { Ionicons } from '@expo/vector-icons';
  import { useNavigation } from '@react-navigation/native';
  import { Alert } from 'react-native';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  import * as ImagePicker from 'expo-image-picker';
  import LinearGradient from "react-native-linear-gradient";
import { BlurView } from "@react-native-community/blur";
    export default function TabLayout() {
      const navigation=useNavigation();
      const [isLoginModalOpen, setLoginModalOpen] = useState(false);
      const [isRegisterModalOpen, setRegisterModalOpen] = useState(false);
      const [isAdminLogin, setIsAdminLogin] = useState(false);
      const [email, setEmail] = useState('');
      const [password, setPassword] = useState('');
      const [registerFormData, setRegisterFormData] = useState({
        name: '',
        email: '',
        phone_number: '',
        CNIC: '',
        password: '',
        confirmPassword: '',
        image:"" , // Image URI for React Native
      });
    
      const handleImageUpload = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.5, // ⚡ Reduce image size
          base64: true,
        });
      
        if (!result.canceled) {
          setRegisterFormData((prev) => ({
            ...prev,
            image: `${result.assets[0].base64}`,
          }));
          //console.log("Base64 Image:", result.assets[0].base64.substring(0, 100)); // Debugging
        }
      };
      
    
      
      
      const handleLogin = async () => {
        console.log({ email, password, isAdminLogin }); // Debugging
      
        // ✅ Check if email and password are empty
        if (!email.trim() || !password.trim()) {
          Alert.alert("Error", "Please enter both email and password.");
          return;
        }
      
        // ✅ Validate Email Format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          Alert.alert("Error", "Please enter a valid email address.");
          return;
        }
      
        try {
          const UserType = isAdminLogin ? "Admin" : "user";
          console.log("Admin Status:", UserType);
      
          const response = await fetch("http://192.168.1.6:3000/api/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ email, password, UserType }),
          });
      
          const data = await response.json();
          console.log("Response Data:", data); // Debugging
      
          if (!response.ok) {
            // ✅ If user doesn't exist, show "No Such User"
            if (data.error?.toLowerCase().includes("user not found") || data.error?.toLowerCase().includes("admin not found")) {
              Alert.alert("Error", "No Such User");
              return;
            }
      
            // ✅ Show invalid credentials alert
            Alert.alert("Error", data.error || "Invalid credentials.");
            return;
          }
      
          // ✅ Ensure token and usertype exist before storing
          if (!data.token || !data.usertype) {
            Alert.alert("Error", "Invalid server response. Please try again.");
            return;
          }
      
          // ✅ Store login data securely
          await AsyncStorage.setItem("auth-token", data.token);
          await AsyncStorage.setItem("type", data.usertype);
      
          Alert.alert("Success", "Login Successful");
          setEmail("");
          setPassword("");
          setLoginModalOpen(false);
      
          // ✅ Navigate to the appropriate screen
          if (data.usertype === "Admin") {
            router.push("/Components/AdminUi/Admin");
          } else {
            router.push("/Components/User/UserDashboard");
          }
        } catch (error) {
          console.error("Login Error:", error);
          Alert.alert("Network Error", "Please check your internet connection and try again.");
        }
      };
      

    const handleRegister = async () => {
        if (!registerFormData.name || !registerFormData.email || !registerFormData.phone_number || 
            !registerFormData.CNIC || !registerFormData.password || !registerFormData.image) {
          Alert.alert("Error", "All fields are required!");
          return;
        }
      
        if (registerFormData.password !== registerFormData.confirmPassword) {
          Alert.alert("Error", "Passwords do not match!");
          return;
        }
      
        const userData = {
          ...registerFormData,
          name: registerFormData.name.toLowerCase(),
          email: registerFormData.email.toLowerCase(),
          UserType: 'user', // ✅ Ensure lowercase
        };
      
        console.log("Sending Data:", userData); // Debugging
      
        try {
          const response = await fetch('http://192.168.1.6:3000/api/signup', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
          });
      
          const data = await response.json();
          console.log("Response:", data); // Debugging
      
          if (response.ok) {
            Alert.alert("Success", data.success || "User successfully registered!");
            setRegisterFormData({
              name: '',
              email: '',
              phone_number: '',
              CNIC: '',
              password: '',
              confirmPassword: '',
              image: '',
            });
          } else {
            Alert.alert("Error", data.error || "Something went wrong. Please try again.");
          }
        } catch (error) {
          console.error("Signup Error:", error);
          Alert.alert("Error", "An error occurred while registering. Please try again.");
        }
      };
    return (
      <>

        <Tabs
          screenOptions={{
            headerShown: true,
            tabBarStyle: { backgroundColor: '#2c3e50', height: 60 },
            tabBarActiveTintColor: '#FF5733',
            tabBarInactiveTintColor: '#777',
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
              headerTitle: () => (
                <CustomHeader
                loginModalOpen={isLoginModalOpen}
                setLoginModalOpen={setLoginModalOpen}
                registerModalOpen={isRegisterModalOpen}
                setRegisterModalOpen={setRegisterModalOpen}
              />
              ),
            }}
          />
          <Tabs.Screen
            name="aboutUs"
            options={{
              title: 'About Us',
              tabBarIcon: ({ color, size }) => <Ionicons name="information" size={size} color={color} />,
              headerTitle: () => (
               
                
                <CustomHeader
                loginModalOpen={isLoginModalOpen}
                setLoginModalOpen={setLoginModalOpen}
                registerModalOpen={isRegisterModalOpen}
                setRegisterModalOpen={setRegisterModalOpen}
                />
              
              ),
            }}
          />
        </Tabs>
   {/* Login Modal */}
   <Modal visible={isLoginModalOpen} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>{isAdminLogin ? 'Admin Login' : 'User Login'}</Text>
            <View style={styles.toggleContainer}>
              <TouchableOpacity onPress={() => setIsAdminLogin(false)} style={[styles.toggleButton, !isAdminLogin && styles.activeToggle]}>
                <Text style={styles.modalText}>User Login</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setIsAdminLogin(true)} style={[styles.toggleButton, isAdminLogin && styles.activeToggle]}>
                <Text style={styles.modalText}>Admin Login</Text>
              </TouchableOpacity>
            </View>
            <TextInput placeholder="Email" placeholderTextColor="white" value={email} onChangeText={setEmail} style={styles.input} />
            <TextInput placeholder="Password" placeholderTextColor="white" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
            <TouchableOpacity onPress={handleLogin} style={styles.button}>
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setLoginModalOpen(false)} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Register Modal */}
      <Modal visible={isRegisterModalOpen} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Register</Text>
            <TextInput placeholderTextColor="white" placeholder="Name" value={registerFormData.name} onChangeText={(text) => setRegisterFormData({ ...registerFormData, name: text })} style={styles.input} />
            <TextInput placeholderTextColor="white" placeholder="Email" value={registerFormData.email} onChangeText={(text) => setRegisterFormData({ ...registerFormData, email: text })} style={styles.input} />
            <TextInput placeholderTextColor="white" placeholder="Phone No" value={registerFormData.phone_number} onChangeText={(text) => setRegisterFormData({ ...registerFormData, phone_number: text })} style={styles.input} />
            <TextInput  placeholderTextColor="white" placeholder="ID-Card No" value={registerFormData.CNIC} onChangeText={(text) => setRegisterFormData({ ...registerFormData, CNIC: text })} style={styles.input} />
            <TextInput placeholderTextColor="white" placeholder="Password" value={registerFormData.password} onChangeText={(text) => setRegisterFormData({ ...registerFormData, password: text })} secureTextEntry style={styles.input} />
            <TextInput  placeholderTextColor="white" placeholder="Confirm Password" value={registerFormData.confirmPassword} onChangeText={(text) => setRegisterFormData({ ...registerFormData, confirmPassword: text })} secureTextEntry style={styles.input} />

            <TouchableOpacity onPress={handleImageUpload} style={styles.button}>
              <Text style={styles.buttonText}>Upload Image</Text>
            </TouchableOpacity>
            {registerFormData.image && <Image source={{ uri: registerFormData.image }} style={styles.imagePreview} />}

            <TouchableOpacity onPress={handleRegister} style={styles.button}>
              <Text style={styles.buttonText}>Register</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setRegisterModalOpen(false)} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
      </>
    );
  }

  // Custom Header
  // Custom Header Component
  interface CustomHeaderProps {
    loginModalOpen: boolean;
    setLoginModalOpen: (val: boolean) => void;
    registerModalOpen: boolean;
    setRegisterModalOpen: (val: boolean) => void;
  }

  const CustomHeader: React.FC<CustomHeaderProps> = ({
    loginModalOpen,
    setLoginModalOpen,
    registerModalOpen,
    setRegisterModalOpen,
  }) => (
    <View style={styles.headerContainer}>
      <Image source={require("../Components/images/logo32.png")} style={styles.logo} />
      <Text style={styles.headerTitle}>FlexiRide</Text>
      <TouchableOpacity onPress={() => setLoginModalOpen(true)} style={styles.authButton}>
        <Text style={styles.authButtonText}>Login</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setRegisterModalOpen(true)} style={styles.authButton}>
        <Text style={styles.authButtonText}>Register</Text>
      </TouchableOpacity>
    </View>
  );

  // Styles
  const styles = StyleSheet.create({
   // FIX: Add missing style

    button: { padding: 10, backgroundColor: 'blue', margin: 10, borderRadius: 5 },
  buttonText: { color: 'white', textAlign: 'center' },
  modalOverlay: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(183, 172, 172, 0.71)' },
  modalBox: { backgroundColor: '#2c3e50', padding: 20, borderRadius: 10, margin: 20,color:"white",textAlign:'center' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10,color:"white",alignSelf:'center'},
  modalText:
  {
color:"#ffff"
  },
  input: { borderWidth: 1, padding: 8, margin: 5, width: 250,color:'#ffff',borderColor:"#ffff" },
  toggleContainer: { flexDirection: 'row', justifyContent: 'center' },
  imagePreview: { width: 100, height: 100, marginTop: 10 },
  closeButton: { alignSelf: 'center', marginTop: 10 ,color:'#ffff'},
  closeButtonText: { color:'#ffff'},
      activeToggle: {
        backgroundColor: "#2c3e50",
        borderRadius:10,
        textAlign:"center"
      },
      toggleButton: {
        padding: 10,
      },
      gradient: {
        flex: 1,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
      },
      blur: {
        ...StyleSheet.absoluteFillObject, // Make blur fill the whole component
      },
      headerContainer: {
        flexDirection: "row",
        alignItems: "center",
      
      },
      logo: {
        width: 50,
        height: 50,
        marginRight:20
      },
      headerTitle: {
        fontSize: 20,
        padding:20,
        fontWeight: "bold",
      },
      authButton: {
        backgroundColor: "#2c3e50",
        borderRadius:10,
        padding: 10,
        marginRight:10
      },
      authButtonText: {
        color: "white",
        fontSize: 16,
      },

  });
