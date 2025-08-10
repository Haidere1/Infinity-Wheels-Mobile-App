import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import DateTimePickerModal from "react-native-modal-datetime-picker";

interface RentSearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  startDate: string;
  setStartDate: (value: string) => void;
  endDate: string;
  setEndDate: (value: string) => void;
  cars: { car_name: string; availableFrom: string; availableTo: string; driver_status: boolean }[];
  setFilteredOffers: (offers: any[]) => void;
}

const RentSearchBar: React.FC<RentSearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  cars,
  setFilteredOffers
}) => {
   const [isStartDatePickerVisible, setStartDatePickerVisibility] =
      useState(false);
    const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false);
  const [vehicleType, setVehicleType] = useState<string>('all');

  const handleConfirmStartDate = (date: Date) => {
    setStartDate(date.toISOString().split("T")[0]);
    setStartDatePickerVisibility(false);
  };

  const handleConfirmEndDate = (date: Date) => {
    setEndDate(date.toISOString().split("T")[0]);
    setEndDatePickerVisibility(false);
  };

  const handleSearchChange = (text: string) => {
    setSearchTerm(text);
    filterOffers(vehicleType, text, startDate, endDate);
  };

  const handleVehicleTypeChange = (newType: string) => {
    setVehicleType(newType);
    filterOffers(newType, searchTerm, startDate, endDate);
  };

  const filterOffers = (type: string, search: string, start: string, end: string) => {
    const filtered = cars.filter((offer) => {
      const matchesSearch = search === '' || offer.car_name.toLowerCase().includes(search.toLowerCase());
      const matchesDate = (!start || new Date(offer.availableFrom) <= new Date(start)) &&
                          (!end || new Date(offer.availableTo) >= new Date(end));
      const matchesType = type === 'all' ||
                          (type === 'with-drivers' && offer.driver_status) ||
                          (type === 'without-drivers' && !offer.driver_status);
      return matchesSearch && matchesDate && matchesType;
    });
    setFilteredOffers(filtered);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RENT it!</Text>
      <TextInput
        style={styles.input}
        placeholder="Search vehicles by name..."
        value={searchTerm}
        onChangeText={handleSearchChange}
      />

      <TouchableOpacity
                onPress={() => setStartDatePickerVisibility(true)}
                style={styles.datePicker}
              >
                <Text style={styles.dateText}>
                  {startDate || "Select Start Date"}
                </Text>
              </TouchableOpacity>
      
              <TouchableOpacity
                onPress={() => setEndDatePickerVisibility(true)}
                style={styles.datePicker}
              >
                <Text style={styles.dateText}>{endDate || "Select End Date"}</Text>
              </TouchableOpacity>

      <DateTimePickerModal
              isVisible={isStartDatePickerVisible}
              mode="date"
              onConfirm={handleConfirmStartDate}
              onCancel={() => setStartDatePickerVisibility(false)}
            />
      <DateTimePickerModal
              isVisible={isEndDatePickerVisible}
              mode="date"
              onConfirm={handleConfirmEndDate}
              onCancel={() => setEndDatePickerVisibility(false)}
            />
      
      <View style={styles.radioGroup}>
        <TouchableOpacity style={styles.button} onPress={() => handleVehicleTypeChange('all')}>
          <Text style={styles.buttonText}>All Vehicles</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handleVehicleTypeChange('with-drivers')}>
          <Text style={styles.buttonText}>With Drivers</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => handleVehicleTypeChange('without-drivers')}>
          <Text style={styles.buttonText}>Without Drivers</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.searchButton} onPress={() => filterOffers(vehicleType, searchTerm, startDate, endDate)}>
        <Text style={styles.searchButtonText}>Search</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    textAlign: 'center',
    marginBottom: 30,
    padding: 20,
    backgroundColor: '#496a8f',
    borderRadius:20,
    shadowColor: 'rgba(87, 192, 218, 0.1)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    position: 'relative'
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
    textTransform: 'uppercase'
  },
  input: {
    margin: 5,
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: 'white',
    color: 'white',
  },
  button: {
    margin: 5,
    padding: 10,
    backgroundColor: '#0078ff',
    borderRadius: 5,
    alignItems: 'center',
  },
  datePicker: {
    flex: 1,
    margin: 5,
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#0078ff",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#222",
  },
  dateText: {
    color: "#ccc",
    fontSize: 16,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
  searchButton: {
    margin: 5,
    padding: 10,
    backgroundColor: '#0078ff',
    borderRadius: 5,
    alignItems: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontSize: 16,
  },
  radioGroup: {
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
});

export default RentSearchBar;