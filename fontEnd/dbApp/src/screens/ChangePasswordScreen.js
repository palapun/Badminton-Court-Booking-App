import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { MaterialIcons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext"; // 👈 ดึง Dark Mode

const API_URL = "http://192.168.0.252:5000";

const ChangePasswordScreen = ({ navigation }) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { darkMode } = useTheme(); // 👈 ใช้งานธีม

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert("ผิดพลาด", "กรุณากรอกข้อมูลให้ครบ");
      return;
    }
  
    if (newPassword !== confirmPassword) {
      Alert.alert("ผิดพลาด", "รหัสผ่านใหม่ไม่ตรงกัน");
      return;
    }
  
    if (newPassword.length < 8) {
      Alert.alert("ผิดพลาด", "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร");
      return;
    }
  
    setLoading(true);
    try {
      const savedUser = await AsyncStorage.getItem("userData");
      const token = await AsyncStorage.getItem("token");
      if (!savedUser || !token) throw new Error("ไม่พบข้อมูลผู้ใช้");
  
      const { email } = JSON.parse(savedUser);
  
      await axios.post(
        `${API_URL}/change-password`,
        {
          email,
          currentPassword: currentPassword.trim(),
          newPassword: newPassword.trim(),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
  
      Alert.alert("สำเร็จ", "เปลี่ยนรหัสผ่านเรียบร้อยแล้ว");
      navigation.goBack();
    } catch (error) {
      Alert.alert(
        "ผิดพลาด",
        error.response?.data?.message || "ไม่สามารถเปลี่ยนรหัสผ่านได้"
      );
    } finally {
      setLoading(false);
    }
  };
  

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#121212" : "#fff" },
      ]}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons
            name="arrow-back"
            size={28}
            color={darkMode ? "#E2F163" : "#6A5ACD"}
          />
        </TouchableOpacity>
        <Text
          style={[
            styles.title,
            { color: darkMode ? "#E2F163" : "#6A5ACD" },
          ]}
        >
          เปลี่ยนรหัสผ่าน
        </Text>
      </View>

      <View
        style={[
          styles.formContainer,
          { backgroundColor: darkMode ? "#B3A0FF" : "#EBD8FF" },
        ]}
      >
        <Text style={[styles.label, { color: "#121212" }]}>รหัสผ่านเดิม</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: darkMode ? "#fff" : "#fff",
              color: "#000",
            },
          ]}
          secureTextEntry
          placeholder="รหัสผ่านเดิม"
          value={currentPassword}
          onChangeText={setCurrentPassword}
          placeholderTextColor="#999"
        />

        <Text style={[styles.label, { color: "#121212" }]}>รหัสผ่านใหม่</Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: darkMode ? "#fff" : "#fff",
              color: "#000",
            },
          ]}
          secureTextEntry
          placeholder="รหัสผ่านใหม่"
          value={newPassword}
          onChangeText={setNewPassword}
          placeholderTextColor="#999"
        />

        <Text style={[styles.label, { color: "#121212" }]}>
          ยืนยันรหัสผ่านใหม่
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: darkMode ? "#fff" : "#fff",
              color: "#000",
            },
          ]}
          secureTextEntry
          placeholder="ยืนยันรหัสผ่านใหม่"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholderTextColor="#999"
        />

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: darkMode ? "#2E2E2E" : "#6A5ACD" },
          ]}
          onPress={handleChangePassword}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>บันทึกการเปลี่ยนรหัสผ่าน</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 12,
  },
  formContainer: {
    borderRadius: 20,
    padding: 20,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default ChangePasswordScreen;
