import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';

const API_URL = 'http://192.168.0.252:5000';

const BookingHistoryScreen = () => {
  const navigation = useNavigation();
  const { darkMode } = useTheme();
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) return;

      const response = await axios.get(`${API_URL}/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchBookings();
    }, [])
  );

  useEffect(() => {
    fetchBookings(); // เผื่อกรณีชำระเงินเสร็จ
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('BookingDetail', { bookingId: item.id })}
      style={[styles.card, { backgroundColor: darkMode ? '#1E1E1E' : '#f4f4f4' }]}
    >
      <Text style={[styles.text, { color: darkMode ? '#fff' : '#121212' }]}>วัน: {item.date}</Text>
      <Text style={[styles.text, { color: darkMode ? '#fff' : '#121212' }]}>ยิม: {item.gym}</Text>
      <Text style={[styles.text, { color: darkMode ? '#fff' : '#121212' }]}>เวลา: {item.time}</Text>
      <Text style={[styles.text, { color: darkMode ? '#fff' : '#121212' }]}>คอร์ท: {item.court}</Text>
      <Text style={[styles.total, { color: '#B3A0FF' }]}>รวม: {item.total} บาท</Text>
      <Text style={[
        styles.statusText,
        item.status === 'paid' ? styles.green : styles.red
      ]}>
        {item.status === 'paid' ? 'ชำระแล้ว' : 'ค้างชำระ'}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <View style={styles.headerRow}>
        <Text style={[styles.header, { color: '#E2F163' }]}>ประวัติการจอง</Text>
      </View>

      {bookings.length === 0 ? (
        <Text style={[styles.noBookingText, { color: darkMode ? '#aaa' : '#777' }]}>ยังไม่มีการจอง</Text>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingTop: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 30, marginBottom: 10 },
  header: { fontSize: 24, fontWeight: 'bold' },
  card: { padding: 16, borderRadius: 16, marginBottom: 16, elevation: 4 },
  text: { fontSize: 16 },
  total: { marginTop: 6, fontWeight: 'bold', fontSize: 16 },
  statusText: { marginTop: 8, fontSize: 14, fontWeight: 'bold', textAlign: 'right' },
  green: { color: '#66BB6A' },
  red: { color: '#EF5350' },
  noBookingText: { fontSize: 16, textAlign: 'center', marginTop: 50 },
});

export default BookingHistoryScreen;
