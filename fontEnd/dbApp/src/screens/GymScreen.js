import React from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";

const courts = [
  { id: "1", name: "อาคารพลศึกษา 3", image: require("../../assets/gym3.jpg"), price: "50", time: "10.00 - 21.00" },
  { id: "2", name: "อาคารพลศึกษา 1", image: require("../../assets/gym1.jpg"), price: "40", time: "10.00 - 21.00" },
];

const GymScreen = ({ navigation }) => {
  const { darkMode } = useTheme();

  const handleGymSelect = (gym) => {
    navigation.navigate("TimeScreen", { court: gym });
  };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? "#121212" : "#fff" }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: darkMode ? "#E2F163" : "#4a148c" }]}>เลือกสนาม</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
          <Ionicons name="person-outline" size={36} color={darkMode ? "#B3A0FF" : "#4a148c"} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={courts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: darkMode ? "#B3A0FF" : "#EBD8FF" }]}
            onPress={() => handleGymSelect(item)}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={[styles.name, { color: darkMode ? "#121212" : "#2E2E2E" }]}>{item.name}</Text>
              <View style={styles.details}>
                <View style={[styles.tag, { backgroundColor: darkMode ? "#fff" : "#fff" }]}>
                  <Ionicons name="cash-outline" size={16} color="#555" />
                  <Text style={styles.tagText}>{item.price}</Text>
                </View>
                <View style={[styles.tag, { backgroundColor: darkMode ? "#fff" : "#fff" }]}>
                  <Ionicons name="time-outline" size={16} color="#555" />
                  <Text style={styles.tagText}>{item.time}</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingTop: 16 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    paddingTop: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  card: {
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: "100%",
    height: 180,
  },
  info: {
    padding: 12,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  tag: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#fff",
  },
  tagText: {
    fontSize: 14,
    marginLeft: 6,
    color: "#2E2E2E",
    fontWeight: "600",
  },
});

export default GymScreen;
