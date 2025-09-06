import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <Text style={styles.subTitle}>Create an account</Text>

      {/* ปุ่ม Student */}
      <TouchableOpacity
        style={styles.option}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("RegisterScreen", { role: "student" })}
      >
        <View style={styles.optionInner}>
          <Ionicons name="school-outline" size={50} color="white" />
          <Text style={styles.optionText}>Student</Text>
        </View>
      </TouchableOpacity>

      {/* ปุ่ม External Person */}
      <TouchableOpacity
        style={styles.option}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("RegisterScreen", { role: "external" })}
      >
        <View style={styles.optionInner}>
          <Ionicons name="people-outline" size={50} color="white" />
          <Text style={styles.optionText}>External Person</Text>
        </View>
      </TouchableOpacity>

      {/* เส้นคั่น + ข้อความ "กรุณาเลือก" */}
      <View style={styles.dividerContainer}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>กรุณาเลือก</Text>
        <View style={styles.divider} />
      </View>

      {/* ปุ่ม Login */}
      <TouchableOpacity
        style={styles.loginButton}
        activeOpacity={0.8}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#E2F163",
    position: "absolute",
    top: 50,
    left: 20,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#E2F163",
    marginBottom: 20,
  },
  option: {
    backgroundColor: "#9B75D8",
    width: "90%",
    paddingVertical: 18,
    borderRadius: 20,
    marginBottom: 15,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  optionInner: {
    flexDirection: "row",
    alignItems: "center",
  },
  optionText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    marginLeft: 15,
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "90%",
    marginVertical: 20,
  },
  divider: {
    flex: 1,
    height: 2,
    backgroundColor: "#888",
  },
  dividerText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E2F163",
    marginHorizontal: 10,
  },
  loginButton: {
    backgroundColor: "#2E2E2E",
    width: "75%",
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  loginText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});


export default HomeScreen;