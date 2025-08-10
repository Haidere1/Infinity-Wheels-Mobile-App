import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Modal,
} from "react-native";

const ChatArea = ({ customerName, onBack, isVisible }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: `Welcome to the chat with ${customerName}`, sender: "system" },
  ]);
  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { id: messages.length + 1, text: newMessage, sender: "user" }]);
      setNewMessage("");
    }
  };

  return (
    <Modal visible={isVisible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.chatContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onBack} style={styles.backButton}>
              <Text style={styles.backButtonText}>Close</Text>
            </TouchableOpacity>
            <Text style={styles.headerTitle}>{customerName}</Text>
          </View>

          {/* Chat Messages */}
          <ScrollView style={styles.chatMessages}>
            {messages.map((message) => (
              <View
                key={message.id}
                style={[
                  styles.message,
                  message.sender === "user" ? styles.userMessage : styles.systemMessage,
                ]}
              >
                <Text style={message.sender === "user" ? styles.userText : styles.systemText}>
                  {message.text}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* Input Field */}
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.messageInput}
              value={newMessage}
              onChangeText={setNewMessage}
              placeholder="Type a message..."
              placeholderTextColor="#ffff"
            />
            <TouchableOpacity onPress={handleSendMessage} style={styles.sendButton}>
              <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(241, 233, 233, 0.5)", // Dim background
    justifyContent: "center",
    alignItems: "center",
  },
  chatContainer: {
    width: "90%",
    backgroundColor: "rgba(110, 196, 224, 0.5)",
    borderRadius: 15,
    padding: 20,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  backButton: {
    backgroundColor: "rgba(87, 198, 218, 0.95)",
    padding: 10,
    borderRadius: 5,
  },
  backButtonText: {
    color: "white",
    fontSize: 14,
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
  },
  chatMessages: {
    height: 250, // Fixed height for scrolling
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 15,
  },
  message: {
    padding: 10,
    borderRadius: 15,
    marginBottom: 10,
    maxWidth: "70%",
    alignSelf: "flex-start",
  },
  userMessage: {
    backgroundColor: "rgba(80, 80, 80, 0.95)",
    alignSelf: "flex-end",
  },
  systemMessage: {
    backgroundColor: "#f1f1f1",
  },
  userText: {
    color: "white",
    textAlign: "right",
  },
  systemText: {
    color: "black",
    textAlign: "left",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    color:"white",
    marginTop: 10,
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    color: "white",
  },
  sendButton: {
    backgroundColor: "rgba(80, 80, 80, 0.95)",
    padding: 10,
    borderRadius: 5,
  },
  sendButtonText: {
    color: "white",
    fontSize: 14,
  },
});

export default ChatArea;
