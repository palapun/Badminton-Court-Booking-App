import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme, ThemeToggleButton } from "../context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

const API_URL = "http://192.168.0.252:5000";

const ProfileScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const { darkMode } = useTheme();
  const [profileImage, setProfileImage] = useState(null);
  const [userData, setUserData] = useState(null);

  const translateUserType = (type) => {
    if (type?.includes("student") && type?.includes("external")) {
      return "นิสิต";
    } else if (type?.includes("external")) {
      return "บุคคลทั่วไป";
    } else {
      return type || "ไม่ระบุ";
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        const savedUser = await AsyncStorage.getItem("userData");
        if (!token || !savedUser) return;

        const { email } = JSON.parse(savedUser);

        const response = await axios.post(
          `${API_URL}/getUser`,
          { email },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.data.user) {
          setUserData(response.data.user);
        }

        const savedImage = await AsyncStorage.getItem("profileImage");
        if (savedImage) {
          setProfileImage(savedImage);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const pickImageFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("การอนุญาต", "กรุณาให้สิทธิ์การเข้าถึงรูปภาพ");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const selectedImage = result.assets[0].uri;
      setProfileImage(selectedImage);
      await AsyncStorage.setItem("profileImage", selectedImage);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.clear();
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  };

  if (!userData) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#9c4dcc" />
        <Text style={{ marginTop: 10 }}>กำลังโหลดข้อมูล...</Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? "#121212" : "#f9f6ff" },
      ]}
    >
      <ThemeToggleButton />

      <TouchableOpacity
        style={styles.profileImageContainer}
        onPress={pickImageFromGallery}
      >
        {profileImage ? (
          <Image source={{ uri: profileImage }} style={styles.profileImage} />
        ) : (
          <Ionicons
            name="person-circle-outline"
            size={130}
            color={darkMode ? "#aaa" : "#9c4dcc"}
          />
        )}
      </TouchableOpacity>

      <View
        style={[
          styles.infoBox,
          { backgroundColor: darkMode ? "#C3A5FF" : "#EBD8FF" },
        ]}
      >


        <InfoItem label="ชื่อ" value={userData.Name} />
        <InfoItem label="นามสกุล" value={userData.Surname} />
        <InfoItem label="รหัสประจำตัว" value={userData.idInfo} />
        <InfoItem label="คณะ" value={userData.faculty} />
        <InfoItem label="Gmail" value={userData.email} />
        <InfoItem label="เบอร์โทรศัพท์" value={userData.phone} />
        <InfoItem
          label="ประเภทบุคคล"
          value={translateUserType(userData.userType)}
        />
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#6A5ACD" }]}
        onPress={() => navigation.navigate("ChangePassword")}
      >
        <Text style={styles.buttonText}>เปลี่ยนรหัสผ่าน</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ab47bc" }]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>ออกจากระบบ</Text>
      </TouchableOpacity>
    </View>
  );
};

const InfoItem = ({ label, value }) => (
  <>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value || "ไม่มีสังกัด"}</Text>
  </>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#121212",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
  profileImageContainer: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    margin:10,
    borderColor: "#fff",
  },
  infoBox: {
    borderRadius: 20,
    padding: 20,
    width: "100%",
    marginBottom: 20,
    backgroundColor: "#B3A0FF",
    elevation: 5,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  label: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#121212",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: "#121212",
    marginTop: 2,
  },
  button: {
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
    backgroundColor: "#2E2E2E",
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  editIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#fff",
    padding: 6,
    borderRadius: 20,
    elevation: 3,
  },
});


export default ProfileScreen;
