import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, ThemeToggleButton } from '../context/ThemeContext';

const BookingGym3 = ({ route, navigation }) => {
  const { selectedDate, selectedStartTime, selectedEndTime, court } = route.params;
  const { darkMode } = useTheme();
  const [selectedcourt, setSelectedCourt] = useState(null);

  const toggleCourtSelection = (courtNumber) => {
    setSelectedCourt((prev) => (prev === courtNumber ? null : courtNumber));
  };

  const leftCourt = [5, 4, 3, 2, 1];
  const rightCourt = [10, 9, 8, 7, 6];

  const totalHours = parseInt(selectedEndTime) - parseInt(selectedStartTime);
  const totalPrice = selectedcourt !== null ? parseInt(court.price) * totalHours : 0;

  const renderCourtColumn = (courts) => (
    <View style={styles.courtColumn}>
      {courts.map((id) => (
        <TouchableOpacity
          key={id}
          style={[
            styles.court,
            { backgroundColor: darkMode ? '#121212' : '#eee' },
            selectedcourt === id && {
              backgroundColor: '#C3A5FF',
            },
          ]}
          onPress={() => toggleCourtSelection(id)}
        >
          <Text style={[styles.courtText, { color: darkMode ? '#fff' : '#000' }]}>{id}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const handleConfirm = () => {
    if (selectedcourt === null) return;

    navigation.navigate("Payment", {
      selectedDate,
      selectedStartTime,
      selectedEndTime,
      courtNumber: selectedcourt,
      totalPrice,
      gym: "ยิม: 3",
    });
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: darkMode ? '#121212' : '#fff' },
      ]}
    >
      <View style={styles.backbutton}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
        </TouchableOpacity>
        <Text style={[styles.title, { color: '#E2F163' }]}>การจองของฉัน</Text>
      </View>

      <View
        style={[
          styles.infoContainer,
          { backgroundColor: darkMode ? '#1F1F1F' : '#EBD8FF' },
        ]}
      >
        <View style={styles.infoRow}>
          <MaterialIcons name="event" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>
            วัน: {selectedDate}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="access-time" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>
            เริ่ม: {selectedStartTime}
          </Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="timer" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>
            จำนวนชั่วโมง: {totalHours}
          </Text>
        </View>
      </View>

      <View style={styles.seatWrapper}>
        {renderCourtColumn(leftCourt)}
        {renderCourtColumn(rightCourt)}
      </View>

      <View
        style={[
          styles.timeContainer,
          { backgroundColor: darkMode ? '#fff' : '#f0f0f0' },
        ]}
      >
        <Text style={[styles.timeText, { color: '#000' }]}>
          {selectedStartTime} ถึง {selectedEndTime}
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={[styles.label, { color: '#C3A5FF' }]}>จำนวนคอร์ท</Text>
        <Text style={[styles.totalText, { color: '#E2F163' }]}>
          {selectedcourt !== null ? "x1" : "x0"}
        </Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={[styles.label, { color: '#C3A5FF' }]}>รวม</Text>
        <Text style={[styles.totalText, { color: '#E2F163' }]}>
          {totalPrice} บาท
        </Text>
      </View>

      <TouchableOpacity
        style={[
          styles.confirmButton,
          {
            backgroundColor:
              selectedcourt !== null ? "#2C2C2C" : darkMode ? "#444" : "#ccc",
          },
        ]}
        disabled={selectedcourt === null}
        onPress={handleConfirm}
      >
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, flexGrow: 1 },
  backbutton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginLeft: 10,
  },
  infoContainer: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  infoText: {
    marginLeft: 10,
    fontSize: 16,
  },
  seatWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  courtColumn: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  court: {
    width: 140,
    height: 80,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#C3A5FF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  courtText: {
    fontWeight: 'bold',
    fontSize: 22,
  },
  timeContainer: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  timeText: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
  },
  totalText: {
    fontSize: 20,
  },
  confirmButton: {
    borderColor: '#C3A5FF',
    borderWidth: 2,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
});

export default BookingGym3;
