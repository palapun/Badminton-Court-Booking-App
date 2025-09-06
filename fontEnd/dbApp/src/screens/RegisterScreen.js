import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import axios from "axios";
import { Picker } from "@react-native-picker/picker";
import { MaterialIcons } from '@expo/vector-icons';

const API_URL = "http://192.168.0.252:5000";

const RegisterScreen = ({ route, navigation }) => {
  const { role } = route.params;
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [faculty, setFaculty] = useState("");
  const [idInfo, setIdInfo] = useState("");
  const [phone, setPhone] = useState("");

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }
  
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters");
      return;
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Invalid email format");
      return;
    }
  
    if (role === 'student' && idInfo.length !== 10) {
      Alert.alert("Error", "Student ID must be exactly 10 digits");
      return;
    }
  
    if (role === 'external' && idInfo.length !== 13) {
      Alert.alert("Error", "ID Card number must be exactly 13 digits");
      return;
    }
  
    const dataToSend = {
      name: name.trim(),
      surname: surname.trim(),
      email: email.trim(),
      password: password.trim(),
      userType: role,
      idInfo: idInfo.trim(),
      phone: phone.trim(),
    };
  
    if (role === 'student') {
      dataToSend.faculty = faculty.trim();
    }
  
    try {
      const response = await axios.post(`${API_URL}/register`, dataToSend, {
        headers: { "Content-Type": "application/json" }
      });
  
      Alert.alert("Success", "Registration successful.", [
        { text: "Go to Login", onPress: () => navigation.navigate("Login") },
      ]);
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || "Registration failed");
    }
  };
  

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.back}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
        </TouchableOpacity>
        <Text style={styles.title}>
          {role === 'student' ? 'Student Registration' : 'External Registration'}
        </Text>
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Last Name</Text>
        <TextInput style={styles.input} value={surname} onChangeText={setSurname} />

        {role === 'student' && (
          <>
            <Text style={styles.label}>Faculty</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={faculty}
                onValueChange={(itemValue) => setFaculty(itemValue)}
                style={styles.pickerSelect}
              >
                <Picker.Item label="เลือกคณะของคุณ" value="" />
                <Picker.Item label="คณะเกษตร" value="เกษตร" />
                <Picker.Item label="คณะวิทยาศาสตร์การกีฬา" value="วิทยาศาสตร์การกีฬา" />
                <Picker.Item label="คณะศิลปศาสตร์และวิทยาศาสตร์" value="ศิลปศาสตร์และวิทยาศาสตร์" />
                <Picker.Item label="คณะศึกษาศาสตร์และพัฒนศาสตร์" value="ศึกษาศาสตร์และพัฒนศาสตร์" />
                <Picker.Item label="คณะสัตวแพทยศาสตร์" value="สัตวแพทยศาสตร์" />
                <Picker.Item label="คณะอุตสาหกรรมบริการ" value="อุตสาหกรรมบริการ" />
                <Picker.Item label="อื่นๆ หรือ ไม่มี" value="อื่นๆ หรือ ไม่มี" />
              </Picker>
            </View>

            <Text style={styles.label}>Student ID</Text>
            <TextInput 
            style={styles.input} 
            value={idInfo} 
            onChangeText={setIdInfo}  
            keyboardType="numeric"
            maxLength={10} />
          </>
        )}

        {role === 'external' && (
          <>
            <Text style={styles.label}>ID Card</Text>
            <TextInput 
            style={styles.input} 
            value={idInfo} 
            onChangeText={setIdInfo} 
            keyboardType="numeric"
            maxLength={13}
            />
          </>
        )}

        <Text style={styles.label}>Phone Number</Text>
        <TextInput 
        style={styles.input} 
        value={phone} onChangeText={setPhone} 
        keyboardType="phone-pad"
        maxLength={10}
        />

        <Text style={styles.label}>E-mail</Text>
        <TextInput 
        style={styles.input} 
        value={email} onChangeText={setEmail} 
        keyboardType="email-address" 
        />

        <Text style={styles.label}>Password</Text>
        <TextInput 
        style={styles.input} 
        secureTextEntry value={password} 
        onChangeText={setPassword}
        maxLength={8} 
        />

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput 
        style={styles.input} 
        secureTextEntry value={confirmPassword} 
        onChangeText={setConfirmPassword} 
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
        <Text style={styles.loginText}>
          Already have an account?{" "}
          <Text style={styles.loginLink} onPress={() => navigation.navigate("Login")}>Log in</Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#E2F163",
    marginLeft: 20,
  },
  formContainer: {
    flex: 1,
    backgroundColor: "#B3A0FF",
    paddingHorizontal: 30,
    paddingVertical: 40,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#121212",
    marginBottom: 5,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  pickerContainer: {
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 12,
  },
  pickerSelect: {
    height: 50,
    width: "100%",
  },
  footer: {
    padding: 15,
    backgroundColor: "#000",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#2E2E2E",
    paddingVertical: 9,
    borderRadius: 25,
    alignItems: "center",
    width: "80%",
    borderWidth: 2,
    borderColor: "#fff",
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "bold",
  },
  loginText: {
    color: "#E2F163",
    marginTop: 10,
  },
  loginLink: {
    color: "#C3A5FF",
    fontWeight: "bold",
  },
  back: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 60,
    marginBottom: 10,
  },
});

export default RegisterScreen;
