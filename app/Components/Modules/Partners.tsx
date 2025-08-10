import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

const Partners = () => {
  return (
    <ScrollView contentContainerStyle={styles.partnersSection}>
      {/* Partners Image */}
      <Image 
        source={require("../images/colab.jpg")} // Ensure the image is in 'assets/images'
        style={styles.partnersImage}
        resizeMode="cover"
      />

      {/* Partners Content */}
      <View style={styles.partnersContent}>
        <Text style={styles.title}>Collaboration with Our Partners</Text>
        <Text style={styles.description}>
          At OWN WHEELS, we are proud to collaborate with esteemed partners across the twin cities of Islamabad and Rawalpindi, ensuring seamless, luxurious, and secure travel experiences. Your journey, our priority. Through partnerships with top hotels, event organizers, and hospitality services, we provide tailored solutions such as luxury convoys, VIP protocol services, and self-drive rentals, catering to both business and leisure travelers. Driven by excellence, tailored for you.

          We also partner with corporate offices and real estate agencies, offering reliable and comfortable services for the business community. These collaborations reflect our shared commitment to excellence and customer satisfaction. Where reliability meets luxury. As we continue to grow, OWN WHEELS remains dedicated to delivering the best transportation experience in the twin cities, combining convenience, luxury, and reliability. OWN WHEELS — Where your journey begins with trust.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  partnersSection: {
    flexDirection: "column", // Stack items vertically in mobile view
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#2c3e50",
  },
  partnersImage: {
    width: "100%", // Full width for responsiveness
    height: 300, // Adjusted for better visibility
    borderRadius: 15,
    borderWidth: 5,
    borderColor: "rgb(253, 254, 255)", // Dark grey border
  },
  partnersContent: {
    width: "100%",
    padding: 20,
    alignItems: "center",
    justifyContent:'center',
    
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "black",
    borderWidth: 2,
    borderColor: "rgb(255, 255, 255)",
    padding: 10,
    borderRadius: 5,
    backgroundColor: "rgb(255, 255, 255)",
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    fontWeight: "bold",
    color: "white",
    textAlign: "left",
    lineHeight: 19,
  },
});

export default Partners;
