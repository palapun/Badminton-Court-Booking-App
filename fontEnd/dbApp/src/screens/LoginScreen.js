import axios from "axios";
import React, { useState } from "react";
import {
    View,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    Text,
    ActivityIndicator,
    Alert
} from "react-native";
import { useTheme, ThemeToggleButton } from "../context/ThemeContext";
import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://192.168.0.252:5000";

const LoginScreen = ({ navigation }) => {
    const { darkMode } = useTheme();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert("Error", "Please fill in both fields.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(`${API_URL}/login`, {
                email,
                password
            });

            const { token, userData } = response.data;

            if (token) {
                Alert.alert("Login Complete", `Welcome, ${userData.Name}`);
                await AsyncStorage.setItem("token", token);
                await AsyncStorage.setItem("userData", JSON.stringify(userData));

                navigation.replace("MainTab", {
                    screen: "GymScreen",
                    params: userData
                });
            } else {
                Alert.alert("Login Failed", "No token returned");
            }
        } catch (error) {
            Alert.alert("Login Failed", error.response?.data?.message || "Unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: darkMode ? "#121212" : "#FFFFFF" }]}>
            {/* ปุ่มย้อนกลับ */}
            <View style={styles.backButtonContainer}>
            <TouchableOpacity
                      onPress={() => {
                        if (navigation.canGoBack()) {
                          navigation.goBack();
                        } else {
                          navigation.navigate("Home"); } }}>
                      <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
                </TouchableOpacity>
            </View>

            {/* Icon */}
            <View style={styles.iconContainer}>
                <MaterialIcons name="person" size={120} color={darkMode ? "#fff" : "#333"} />
            </View>

            {/* หัวข้อ */}
            <Text style={[styles.title, { color: darkMode ? "#E2F163" : "#9B75D8" }]}>
                Member login
            </Text>

            {/* ช่องกรอกข้อมูล */}
            <View style={[styles.inputContainer, { backgroundColor: darkMode ? "#2C2C2C" : "#fff" }]}>
                <MaterialIcons name="email" size={24} color="#aaa" style={styles.icon} />
                <TextInput
                    style={[styles.input, { color: darkMode ? "#fff" : "#333" }]}
                    placeholder="Email"
                    placeholderTextColor="#aaa"
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            <View style={[styles.inputContainer, { backgroundColor: darkMode ? "#2C2C2C" : "#fff" }]}>
                <MaterialIcons name="lock" size={24} color="#aaa" style={styles.icon} />
                <TextInput
                    style={[styles.input, { color: darkMode ? "#fff" : "#333" }]}
                    placeholder="Password"
                    placeholderTextColor="#aaa"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
            </View>

            {/* ปุ่มล็อกอิน */}
            {loading ? (
                <ActivityIndicator size="large" color="#E2F163" />
            ) : (
                <TouchableOpacity
                    style={[
                        styles.button,
                        { backgroundColor: darkMode ? "#9B75D8" : "#9B75D8", borderColor: "#fff" },
                    ]}
                    onPress={handleLogin}
                >
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
            )}

            {/* ปุ่มสมัครสมาชิก */}
            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={[styles.registerText, { color: darkMode ? "#E2F163" : "#9B75D8" }]}>
                    Don't have an account? Register
                </Text>
            </TouchableOpacity>

            {/* ปุ่มเปลี่ยนโหมดสี */}
            <ThemeToggleButton />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
      backgroundColor: "#121212",
    },
    backButtonContainer: {
      position: "absolute",
      top: 80,
      left: 20,
      zIndex: 10,
    },
    iconContainer: {
      marginBottom: 30,
    },
    title: {
      fontSize: 30,
      fontWeight: "bold",
      textAlign: "center",
      color: "#E2F163",
      marginBottom: 50,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      width: "100%",
      height: 50,
      backgroundColor: "#fff",
      borderRadius: 10,
      paddingHorizontal: 10,
      marginBottom: 20,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    icon: {
      marginRight: 10,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: "#121212",
    },
    button: {
      backgroundColor: "#2E2E2E",
      paddingVertical: 12,
      borderRadius: 25,
      alignItems: "center",
      width: "100%",
      borderWidth: 2,
      borderColor: "#fff",
      marginTop: 10,
    },
    buttonText: {
      fontSize: 18,
      color: "#fff",
      fontWeight: "bold",
    },
    registerText: {
      textAlign: "center",
      fontSize: 14,
      color: "#E2F163",
      marginTop: 25,
    },
  });
  

export default LoginScreen;
