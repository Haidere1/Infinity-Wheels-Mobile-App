import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  Modal,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from "react-native";

const EditModal = ({ client, onClose, onSave }) => {
  const [updatedClient, setUpdatedClient] = useState({ ...client });
  

  const handleChange = (field, value) => {
    setUpdatedClient((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
    const token = await AsyncStorage.getItem("auth-token");
      const response = await fetch("http://192.168.1.6:3000/api/updataUser", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token||"",
          
        },
        body: JSON.stringify(updatedClient),
      });
      const data = await response.json();
      if (response.ok) {
        onSave(updatedClient);
        Alert.alert("Success", "User updated successfully");
      } else {
        Alert.alert("Error", data.error);
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred");
    }
    onClose();
  };

  return (
    <Modal visible={true} transparent={true} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text>Edit Client</Text>
          <TextInput
            style={styles.input}
            value={updatedClient.name}
            placeholder="Name"
            onChangeText={(value) => handleChange("name", value)}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={updatedClient.email}
            onChangeText={(value) => handleChange("email", value)}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Numer"
            value={updatedClient.phone_number}
            onChangeText={(value) => handleChange("phone_number", value)}
          />
          <View style={styles.modalActions}>
            <Button title="Save" onPress={handleSave} />
            <Button title="Cancel" onPress={onClose} color="red" />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const DeleteModal = ({ client, onClose, onConfirm }) => {
  const handleDelete = async () => {
    try {
        const token = await AsyncStorage.getItem("auth-token");
      const response = await fetch("http://192.168.1.6:3000/api/updataUser", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token||"",
          "permission": "admin",
        },
        body: JSON.stringify({ userId: client._id }),
      });
      const data = await response.json();
      if (response.ok) {
        onConfirm(client);
        Alert.alert("Success", "User deleted successfully");
      } else {
        Alert.alert("Error", data.error);
      }
    } catch (error) {
      Alert.alert("Error", "An error occurred");
    }
    onClose();
  };

  return (
    <Modal visible={true} transparent={true} animationType="slide">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text>Are you sure you want to delete {client.name}?</Text>
          <View style={styles.modalActions}>
            <Button title="Yes, Delete" onPress={handleDelete} color="red" />
            <Button title="Cancel" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [selectedClient, setSelectedClient] = useState(null);
  const [modalType, setModalType] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token");
        const response = await fetch("http://192.168.1.6:3000/api/getUser", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "auth-token": token,
            "user":"all"

          },
        });
        const data = await response.json();
        if (response.ok) {
          setClients(data);
        
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchClients();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Car Owners</Text>
      <View style={styles.header}>
        <Text style={styles.headerText}>Image:</Text>
        <Text style={styles.headerText}>Name:</Text>
        <Text style={styles.headerText}>Phone:</Text>
        
      </View>
      <FlatList 
        data={clients}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.clientItem}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.contentText}>{item.name}</Text>
            <Text style={{color:"white"}}> {item.phone_number}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => { setSelectedClient(item); setModalType('edit'); }}>
                <Text>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => { setSelectedClient(item); setModalType('delete'); }}>
                <Text>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      {modalType === "edit" && selectedClient && (
        <EditModal client={selectedClient} onClose={() => setModalType(null)} onSave={(updatedClient) => {
          setClients((prev) => prev.map((c) => (c._id === updatedClient._id ? updatedClient : c)));
          setModalType(null);
        }} />
      )}
      {modalType === "delete" && selectedClient && (
        <DeleteModal client={selectedClient} onClose={() => setModalType(null)} onConfirm={(deletedClient) => {
          setClients((prev) => prev.filter((c) => c._id !== deletedClient._id));
          setModalType(null);
        }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
    header:{
        display:'flex',
        flexDirection:'row',
        columnGap:50,
        marginBottom:20,
        
        
        },
        headerText:{
            fontSize:20,
            color:"purple",
            fontStyle:'bold',
            color:"white",
            padding:5,
        },
        contentText:
        {
            padding:40,
            color:"white"
        },
  container: { flex: 1, padding:0 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10,color:"white",padding:20 },
  clientItem: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  image: { width: 50, height: 50, borderRadius: 25, marginRight: 10 },
  actions: { flexDirection: "row", marginLeft: "auto" },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { backgroundColor: "white", padding: 20, borderRadius: 10 },
  input: { borderWidth: 1, padding: 8, marginBottom: 10, width: 200 },
  modalActions: { flexDirection: "row", justifyContent: "space-between" },
});

export default Clients;
