import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Image, Alert, Modal, ActivityIndicator
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as ImagePicker from 'expo-image-picker';
import { MaterialIcons } from '@expo/vector-icons';
import axios from 'axios';
import uuid from 'react-native-uuid';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';

const API_URL = "http://192.168.0.252:5000"; 

const PaymentScreen = ({ route, navigation }) => {
  const [image, setImage] = useState(null);
  const [showQR, setShowQR] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600);
  const { darkMode } = useTheme();
  const accountNumber = "1183656917";

  const { selectedDate, selectedStartTime, selectedEndTime, courtNumber, totalPrice, gym } = route.params;

  useEffect(() => {
    if (timeLeft <= 0) return;
    const interval = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    const secs = String(seconds % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  };

  const copyToClipboard = () => {
    Clipboard.setStringAsync(accountNumber);
    Alert.alert("คัดลอกแล้ว", "คัดลอกเลขบัญชีเรียบร้อยแล้ว");
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePaymentSuccess = async () => {
    if (!image) {
      Alert.alert("กรุณาแนบสลิปก่อน");
      return;
    }

    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("ไม่พบ token", "กรุณาเข้าสู่ระบบใหม่");
        return;
      }

      const id = uuid.v4();
      const localUri = image;
      const filename = localUri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename ?? '');
      const type = match ? `image/${match[1]}` : `image`;

      const formData = new FormData();
      formData.append("date", selectedDate);
      formData.append("gym", gym);
      formData.append("time", `${selectedStartTime} - ${selectedEndTime}`);
      formData.append("court", courtNumber);
      formData.append("total", totalPrice);
      formData.append("status", "paid");
      formData.append("slip", {
        uri: localUri,
        name: filename,
        type,
      });

      await axios.post(`${API_URL}/booking`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      Alert.alert("สำเร็จ", "ชำระเงินเรียบร้อยแล้ว");
      navigation.navigate("MainTab", { screen: "BookingHistory" });
    } catch (error) {
      console.error("Upload Error:", error);
      Alert.alert("ผิดพลาด", "ไม่สามารถบันทึกข้อมูลได้");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <TouchableOpacity style={styles.backbutton} onPress={() => navigation.goBack()}>
        <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
      </TouchableOpacity>

      <View style={[styles.card, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}>
        <Image source={require('../../assets/time.png')} style={styles.timeIcon} />
        <Text style={[styles.status, { color: "#2E2E2E" }]}>Pending</Text>
        <Text style={[styles.waiting, { color: darkMode ? "#121212" : "#333" }]}>
          เวลาคงเหลือ <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
        </Text>

        <View style={styles.accountBox}>
          <View style={styles.accountInfo}>
            <Image source={require('../../assets/bank.png')} style={styles.bankIcon} />
            <View>
              <Text style={styles.accountNumber}>{accountNumber}</Text>
              <Text style={styles.bankText}>ธนาคารกสิกรไทย{'\n'}ปุณยวัจน์ เสนาดี</Text>
            </View>
            <TouchableOpacity style={styles.copyButton} onPress={copyToClipboard}>
              <Text style={styles.copyText}>copy</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => setShowQR(true)} style={styles.qrIconBox}>
            <Image source={require('../../assets/code.png')} style={styles.qrIcon} />
            <Text style={styles.qrText}>qr code</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.totalLabel}>รวม</Text>
      <Text style={[styles.totalAmount, { color: darkMode ? "#fff" : "#121212" }]}>
        {totalPrice || 0} บาท
      </Text>

      <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
        <Text style={styles.uploadText}>แนบสลิปการชำระเงิน</Text>
      </TouchableOpacity>

      {image && <Image source={{ uri: image }} style={styles.uploadedImage} />}

      <TouchableOpacity
        style={[styles.uploadButton, { marginTop: 10, backgroundColor: '#66BB6A' }]}
        onPress={handlePaymentSuccess}
      >
        <Text style={styles.uploadText}>ยืนยันการชำระเงิน</Text>
      </TouchableOpacity>

      <Modal visible={showQR} transparent animationType="fade">
        <View style={styles.modalBackground}>
          <TouchableOpacity onPress={() => setShowQR(false)} style={styles.modalCloseArea}>
            <Image source={require('../../assets/qr.png')} style={styles.qrPopup} />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  backbutton: { position: 'absolute', top: 50, left: 20, zIndex: 10 },
  card: { borderRadius: 20, padding: 20, alignItems: 'center', marginBottom: 30 },
  timeIcon: { width: 50, height: 50, marginBottom: 10 },
  status: { fontSize: 20, fontWeight: 'bold' },
  waiting: { fontSize: 14, marginBottom: 15 },
  timer: { color: '#4B0082', fontWeight: 'bold' },
  accountBox: { width: '100%', backgroundColor: '#fff', borderRadius: 15, padding: 15, marginTop: 10 },
  accountInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bankIcon: { width: 30, height: 30, marginRight: 10 },
  accountNumber: { fontSize: 16, fontWeight: 'bold', color: "#121212" },
  bankText: { fontSize: 13, color: '#555', marginTop: 2 },
  copyButton: { backgroundColor: "#2E2E2E", paddingVertical: 4, paddingHorizontal: 10, borderRadius: 6, borderWidth: 1, borderColor: "#fff" },
  copyText: { color: '#fff', fontWeight: 'bold' },
  qrIconBox: { alignItems: 'center', marginTop: 15 },
  qrIcon: { width: 30, height: 30 },
  qrText: { fontSize: 12, color: '#2E2E2E', marginTop: 4 },
  totalLabel: { color: '#E2F163', fontSize: 16, textAlign: 'center', marginBottom: 5 },
  totalAmount: { fontSize: 30, fontWeight: 'bold', textAlign: 'center', marginBottom: 20 },
  uploadButton: { backgroundColor: "#2E2E2E", padding: 15, borderRadius: 25, borderWidth: 2, borderColor: "#fff" },
  uploadText: { textAlign: 'center', color: '#fff', fontWeight: 'bold' },
  uploadedImage: { width: 200, height: 200, marginTop: 20, alignSelf: 'center', borderRadius: 10 },
  modalBackground: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', alignItems: 'center' },
  modalCloseArea: { padding: 20 },
  qrPopup: { width: 250, height: 250, borderRadius: 10 },
});

export default PaymentScreen;
