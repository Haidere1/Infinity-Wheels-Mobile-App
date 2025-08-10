import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import DateTimePickerModal from "react-native-modal-datetime-picker";

interface SearchBarProps {
  title:string,
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  cars: { car_name: string; availableFrom: string; availableTo: string; driver_status: boolean }[];
  setFilteredOffers: (offers: any[]) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  title,
  searchTerm,
  setSearchTerm,
  startDate,
  setStartDate,
  endDate,
  setEndDate,

}) => {
  const [isStartDatePickerVisible, setStartDatePickerVisibility] =
    useState(false);
  const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false);

  const handleConfirmStartDate = (date: Date) => {
    setStartDate(date.toISOString().split("T")[0]);
    setStartDatePickerVisibility(false);
  };

  const handleConfirmEndDate = (date: Date) => {
    setEndDate(date.toISOString().split("T")[0]);
    setEndDatePickerVisibility(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <View >
        <TextInput
          style={styles.input}
          placeholder="Search vehicles by name..."
          placeholderTextColor="#ccc"
          value={searchTerm}
          onChangeText={setSearchTerm}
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

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Date Picker Modals */}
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

export default SearchBar;
