import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Pressable } from "react-native";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const TopNav = ({ onSearch, searchQuery }) => {
  const [showDropdown, setShowDropdown] = useState(false);

  const handleSearchChange = (query) => {
    onSearch(query);
  };

  const handleProfileClick = () => {
    setShowDropdown((prev) => !prev);
  };

  const handleLogout = () => {
    AsyncStorage.removeItem("auth-token");
    router.push("")
  };

  const handleProfileRedirect = () => {
    router.push("/Components/Admin/Admin");
  };

  return (
    <View style={styles.topNav}>
      {/* Search Bar */}
      <View style={styles.searchBarContainer}>
        <TextInput
          value={searchQuery}
          onChangeText={handleSearchChange}
          style={styles.searchBarInput}
          placeholder="🔍 Search here..."
        />
      </View>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Text style={styles.adminText}>Administrator</Text>
        <TouchableOpacity onPress={handleProfileClick}>
          <Image source={require("../images/profile.jpg")} style={styles.profileIcon} />
        </TouchableOpacity>

        {showDropdown && (
          <Pressable
            style={styles.dropdownOverlay}
            onPress={() => setShowDropdown(false)} // Close when clicking outside
          >
            <View style={styles.dropdownMenu}>
              <TouchableOpacity onPress={handleProfileRedirect}>
                <Text style={styles.dropdownItem}>Profile</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleLogout}>
                <Text style={styles.dropdownItem}>Logout</Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    backgroundColor:"#2c3e50",
    borderBottomColor:"white",
    marginBottom:20
  },
  searchBarContainer: {
    flex: 1,
  },
  searchBarInput: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative", 
  backgroundColor:"#2c3e50",
    zIndex:25// Fix absolute dropdown positioning
  },
  adminText: {
    fontSize: 16,
    marginRight: 10,
    color:'white'
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  dropdownOverlay: {
    position: "absolute",
    top: 50,
    right: 0,
    width: 120,
    backgroundColor: "transparent",
  },
  dropdownMenu: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dropdownItem: {
    paddingVertical: 5,
    fontSize: 16,
  },
});

export default TopNav;
