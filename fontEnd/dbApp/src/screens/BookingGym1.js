import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const BookingGym1 = ({ route, navigation }) => {
  const { selectedDate, selectedStartTime, selectedEndTime, court } = route.params;
  const { darkMode } = useTheme();
  const [selectedCourt, setSelectedCourt] = useState(null);

  const toggleCourtSelection = (courtNumber) => {
    setSelectedCourt((prev) => (prev === courtNumber ? null : courtNumber));
  };

  const courtsLeft = [
    { id: 1, available: true },
    { id: 2, available: true },
  ];

  const courtsMiddle = [
    { id: 3, available: true },
    { id: 4, available: true },
    { id: 5, available: true },
  ];

  const courtsRight = [
    { id: 6, available: true },
    { id: 7, available: true },
  ];

  const totalHours = parseInt(selectedEndTime) - parseInt(selectedStartTime);
  const totalPrice = selectedCourt !== null ? parseInt(court.price) * totalHours : 0;

  const handleConfirm = () => {
    if (selectedCourt === null) return;

    navigation.navigate("Payment", {
      selectedDate,
      selectedStartTime,
      selectedEndTime,
      courtNumber: selectedCourt,
      totalPrice,
      gym: "ยิม: 1",
    });
  };

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: darkMode ? '#121212' : '#fff' },
      ]}
    >
      <View style={styles.back}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
        </TouchableOpacity>
        <Text style={[styles.title, { color: '#E2F163' }]}>การจองของฉัน</Text>
      </View>

      <View style={[
        styles.infoContainer,
        { backgroundColor: darkMode ? '#1F1F1F' : '#EBD8FF' },
      ]}>
        <View style={styles.infoRow}>
          <MaterialIcons name="event" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>วัน: {selectedDate}</Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="access-time" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>เริ่ม: {selectedStartTime}</Text>
        </View>
        <View style={styles.infoRow}>
          <MaterialIcons name="timer" size={20} color="#E2F163" />
          <Text style={[styles.infoText, { color: darkMode ? '#fff' : '#000' }]}>จำนวนชั่วโมง: {totalHours}</Text>
        </View>
      </View>

      <View style={styles.courtWrapper}>
        {[courtsLeft, courtsMiddle, courtsRight].map((column, colIndex) => (
          <View key={colIndex} style={styles.courtColumn}>
            {column.map((courtItem) => (
              <TouchableOpacity
                key={courtItem.id}
                style={[
                  colIndex === 1 ? middleStyles.court : styles.court,
                  {
                    backgroundColor: selectedCourt === courtItem.id
                      ? '#C3A5FF'
                      : darkMode ? '#121212' : '#eee',
                  },
                ]}
                onPress={() => courtItem.available && toggleCourtSelection(courtItem.id)}
              >
                <Text style={{
                  color: selectedCourt === courtItem.id ? '#000' : darkMode ? '#fff' : '#000',
                  fontWeight: 'bold',
                  fontSize: 22,
                }}>{courtItem.id}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>

      <View style={[styles.timeContainer, { backgroundColor: darkMode ? '#fff' : '#eee' }]}>
        <Text style={[styles.timeText, { color: '#000' }]}>{selectedStartTime} ถึง {selectedEndTime}</Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={[styles.label, { color: '#C3A5FF' }]}>จำนวนคอร์ท</Text>
        <Text style={[styles.totalText, { color: '#E2F163' }]}>
          {selectedCourt !== null ? 'x1' : 'x0'}
        </Text>
      </View>

      <View style={styles.summaryRow}>
        <Text style={[styles.label, { color: '#C3A5FF' }]}>รวม</Text>
        <Text style={[styles.totalText, { color: '#E2F163' }]}>{totalPrice} บาท</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.confirmButton,
          {
            backgroundColor:
              selectedCourt !== null ? '#2C2C2C' : darkMode ? '#444' : '#ccc',
          },
        ]}
        disabled={selectedCourt === null}
        onPress={handleConfirm}
      >
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, flexGrow: 1 },
  back: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    marginBottom: 10,
  },
  title: { fontSize: 24, fontWeight: "bold", marginLeft: 10 },
  infoContainer: {
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  infoText: { marginLeft: 10, fontSize: 16 },
  courtWrapper: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  courtColumn: { alignItems: 'center' },
  court: {
    width: 90,
    height: 150,
    margin: 5,
    borderWidth: 2,
    borderRadius: 15,
    borderColor: '#C3A5FF',
    justifyContent: 'center',
    alignItems: 'center',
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
  label: { fontSize: 16 },
  totalText: { fontSize: 20 },
  confirmButton: {
    borderColor: '#C3A5FF',
    borderWidth: 2,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
  },
  confirmText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 18 },
});

const middleStyles = StyleSheet.create({
  court: {
    width: 150,
    height: 90,
    margin: 8,
    borderWidth: 2,
    borderRadius: 15,
    borderColor: '#C3A5FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default BookingGym1;
