import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import Sidebar from "./Sidebar";
import TopNav from "./TopNav";
import Clients from "../Admin/Clients";
import AllCars from "../Admin/AllCars";
import History from "../Admin/History";
import PendingPayment from "../Admin/PendingPayments";
import AdminPage from "../Admin/Admin";

const Dashboard = () => {
  const [activeComponent, setActiveComponent] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [recentBookings, setRecentBookings] = useState({ all_order: [] });
  const [NOofUser, setNoUser] = useState(0);
  const [NoCars, setNoCars] = useState(0);
  const [rev, setRev] = useState(0);
  const navigation = useNavigation();
  let revenue = 0;

  useEffect(() => {
    const checkAuth = async () => {
      const token = await AsyncStorage.getItem("auth-token");
      const userType = await AsyncStorage.getItem("type");

      if (userType === "user" && token) {
        navigation.navigate("UserDashboard");
      } else if (!token) {
        navigation.navigate("Login");
      }
    };

    const fetchRequests = async () => {
      try {
        const token = await AsyncStorage.getItem("auth-token");

        const responseCars = await fetch("http://192.168.1.6:3000/api/getNoCars", {
          method: "GET",
          headers: { "Content-Type": "application/json", "auth-token": token },
        });
        if (responseCars.ok) {
          const data = await responseCars.json();
          setNoCars(data.data.NoCars);
        }

        const responseUsers = await fetch("http://192.168.1.6:3000/api/getUser", {
          method: "GET",
          headers: { "Content-Type": "application/json", "auth-token": token, "user": "all" },
        });
        if (responseUsers.ok) {
          const data = await responseUsers.json();
          setNoUser(data.length);
        }

        const responseBookings = await fetch("http://192.168.1.6:3000/api/orderReq", {
          method: "GET",
          headers: { "Content-Type": "application/json", "auth-token": token, options: "all" },
        });
        if (responseBookings.ok) {
          const data = await responseBookings.json();
          setRecentBookings(data.data);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    recentBookings.all_order.forEach((booking) => {
      const matchingRentData = recentBookings?.rentData?.find((rent) => rent._id === booking.productID);
      const matchingDealsData = recentBookings?.dealsData?.find((deal) => deal._id === booking.productID);

      if (booking.money_status === "Paid") {
        if (matchingDealsData) {
          revenue += parseInt(matchingDealsData?.price, 10);
        } else {
          revenue += parseInt(matchingRentData?.fare, 10);
        }
      }
    });

    setRev(revenue);
    checkAuth();
    fetchRequests();
  }, []);

  const handleSearch = (query) => setSearchQuery(query);

  const filteredBookings = recentBookings.all_order.filter((booking) =>
    [booking._id, booking.StartDate, booking.Status, booking.money_status, booking.EndDate, booking.productID]
      .some((field) => field?.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const renderActiveComponent = () => {
    switch (activeComponent) {
      case "Dashboard":
        return (
          <ScrollView style={styles.dashboardContent}>
            <View style={styles.metricsSection}>
              <MetricCard title="Total Revenue" value={`${rev} PKR`} />
              <MetricCard title="Total Clients" value={NOofUser} />
              <MetricCard title="Total Car List" value={NoCars} />
            </View>

            {/* Table Structure */}
            <View style={styles.tableContainer}>
              {/* Table Header */}
              <View style={styles.tableHeader}>
                <Text style={styles.headerCell}>Booked By</Text>
                <Text style={styles.headerCell}>Car Name</Text>
                <Text style={styles.headerCell}>Status</Text>
                <Text style={styles.headerCell}>Start Date</Text>
                <Text style={styles.headerCell}>End Date</Text>
                <Text style={styles.headerCell}>Amount</Text>
              </View>

              <FlatList
                data={filteredBookings}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => {
                  const matchingRentData = recentBookings?.rentData?.find((rent) => rent._id === item.productID);
                  const matchingDealsData = recentBookings?.dealsData?.find((deal) => deal._id === item.productID);
                  return (
                    <View style={styles.tableRow}>
                      <Text style={styles.cell}>{item.userName}</Text>
                      <Text style={styles.cell}>{matchingRentData?.car_name || matchingDealsData?.title || "N/A"}</Text>
                      <Text style={[styles.cell, item.money_status === "Paid" ? styles.statusPaid : styles.statusPending]}>
                        {item.money_status}
                      </Text>
                      <Text style={styles.cell}>{item.StartDate}</Text>
                      <Text style={styles.cell}>{item.EndDate}</Text>
                      <Text style={styles.cell}>{matchingDealsData?.price || matchingRentData?.fare || "N/A"}</Text>
                    </View>
                  );
                }}
              />
            </View>
          </ScrollView>
        );
      case "Admin":
        return <AdminPage searchQuery={searchQuery} />;
      case "Clients":
        return <Clients searchQuery={searchQuery} />;
      case "AllCars":
        return <AllCars searchQuery={searchQuery} />;
      case "History":
        return <History searchQuery={searchQuery} />;
      case "PendingPayments":
        return <PendingPayment searchQuery={searchQuery} />;
      default:
        return <Text style={styles.errorText}>404 - Not Found</Text>;
    }
  };

  return (
    <View style={styles.container}>
      <Sidebar setActiveComponent={setActiveComponent} />
      <View style={styles.main}>
        <TopNav searchQuery={searchQuery} onSearch={handleSearch} />
        {renderActiveComponent()}
      </View>
    </View>
  );
};

// Metric Card Component
const MetricCard = ({ title, value }) => (
  <View style={styles.metricCard}>
    <Text style={styles.metricTitle}>{title}</Text>
    <Text style={styles.metricValue}>{value}</Text>
  </View>
);

// Styles
const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", backgroundColor: "#2c3e50" },
  main: { flex: 1, padding: 0 },
  dashboardContent: { padding: 5, backgroundColor:"#2c3e50" },
  metricsSection: { flexDirection: "row", justifyContent: "space-around" },
  metricCard: { padding: 20, backgroundColor: "#ddd", borderRadius: 8 },
  metricTitle: { fontWeight: "bold" },
  metricValue: { fontSize: 18 },
  tableContainer: { marginTop: 20 },
  tableHeader: { flexDirection: "row", backgroundColor: "#333", padding: 10 },
  headerCell: { flex: 1, color: "#fff", fontWeight: "bold", textAlign: "center" },
  tableRow: { flexDirection: "row", borderBottomWidth: 1, padding: 10 },
  cell: { flex: 1, textAlign: "center", color: "#fff" },
  statusPaid: { color: "green" },
  statusPending: { color: "red" },
  errorText: { textAlign: "center", marginTop: 20 },
});

export default Dashboard;
