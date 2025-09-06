import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Alert,
  Modal,
} from 'react-native';
import { MaterialIcons, Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../context/ThemeContext';

const API_URL = "http://192.168.0.252:5000";

const BookingDetailScreen = ({ route, navigation }) => {
  const { bookingId } = route.params;
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showQR, setShowQR] = useState(false);
  const { darkMode } = useTheme();

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const res = await axios.get(`${API_URL}/booking/${bookingId}`);
        setBooking(res.data.booking);
      } catch (error) {
        console.error("Error fetching booking:", error);
        Alert.alert("ผิดพลาด", "ไม่พบข้อมูลการจอง");
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [bookingId]);

  const copyToClipboard = () => {
    Clipboard.setStringAsync("0874571296");
    Alert.alert("คัดลอกแล้ว", "คัดลอกเลขบัญชีเรียบร้อยแล้ว");
  };

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
        <ActivityIndicator size="large" color="#E2F163" />
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
        <Text style={[styles.errorText, { color: darkMode ? '#fff' : '#121212' }]}>
          ไม่พบข้อมูลการจอง
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
        <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
      </TouchableOpacity>

      <View style={[styles.card, { backgroundColor: darkMode ? '#EBD8FF' : '#fff' }]}>
        <View style={styles.row}>
          <Ionicons name="person-circle-outline" size={60} color="#A98DF0" />
          <View style={{ marginLeft: 10 }}>
            <Text style={[styles.info, { color: darkMode ? '#000' : '#000' }]}>เลขการจอง: {booking.id}</Text>
            <Text style={[styles.info, { color: darkMode ? '#000' : '#000' }]}>วัน: {booking.date}</Text>
            <Text style={[styles.info, { color: darkMode ? '#000' : '#000' }]}>ยิม: {booking.gym}</Text>
            <Text style={[styles.info, { color: darkMode ? '#000' : '#000' }]}>เวลา: {booking.time}</Text>
            <Text style={[styles.info, { color: darkMode ? '#000' : '#000' }]}>คอร์ท: {booking.court}</Text>
            <Text style={styles.total}>รวม: {booking.total} บาท</Text>
            <Text
              style={[
                styles.status,
                {
                  color: booking.status === 'paid' ? '#66BB6A' : '#EF5350',
                },
              ]}
            >
              {booking.status === 'paid' ? 'ชำระแล้ว' : 'ค้างชำระ'}
            </Text>
          </View>
        </View>

        {booking.slip && (
          <Image
            source={{ uri: `${API_URL}/uploads/${booking.slip}` }}
            style={styles.slipImage}
          />
        )}
      </View>

      <Modal visible={showQR} transparent animationType="fade">
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setShowQR(false)}>
          <Image source={require('../../assets/qr.png')} style={styles.qrPopup} />
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 40,
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  card: {
    marginTop: 80,
    borderRadius: 20,
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  info: {
    fontSize: 14,
    marginBottom: 3,
  },
  total: {
    color: '#A98DF0',
    marginTop: 4,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 4,
  },
  slipImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    borderRadius: 10,
    marginTop: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrPopup: {
    width: 250,
    height: 250,
    borderRadius: 12,
  },
});

export default BookingDetailScreen;
