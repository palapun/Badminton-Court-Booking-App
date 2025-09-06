import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useNavigation } from '@react-navigation/native'; 
import { Calendar } from "react-native-calendars";
import { alertsData } from "../constants/alerts"; 
import moment from "moment"; 
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme, ThemeToggleButton } from "../context/ThemeContext";

const times = [
  "10.00", "11.00", "12.00", "13.00", "14.00", "15.00", "16.00", "17.00", "18.00", "19.00", "20.00", "21.00"
];

const TimeScreen = ({ route, navigation }) => {
  const { court } = route.params;
  const { darkMode } = useTheme(); 

  const [selectedDate, setSelectedDate] = useState('');
  const [selectedStartTime, setSelectedStartTime] = useState(null);
  const [selectedEndTime, setSelectedEndTime] = useState(null);
  const [isHoliday, setIsHoliday] = useState(false);
  const [currentDate, setCurrentDate] = useState(moment().format("YYYY-MM-DD"));

  useEffect(() => {
    if (selectedDate && alertsData[selectedDate]) {
      setIsHoliday(true);
    } else {
      setIsHoliday(false);
    }
  }, [selectedDate]);

  const handleTimeSelection = (time) => {
    if (!selectedStartTime) {
      setSelectedStartTime(time);
      setSelectedEndTime(null);
    } else if (!selectedEndTime) {
      const startIndex = times.indexOf(selectedStartTime);
      const endIndex = times.indexOf(time);

      if (startIndex === endIndex) {
        alert("กรุณาเลือกเวลาที่แตกต่างกัน");
        return;
      }

      let start = startIndex;
      let end = endIndex;

      if (endIndex < startIndex) {
        [start, end] = [endIndex, startIndex];
      }

      const duration = end - start;
      if (duration > 2) {
        alert("เลือกเวลาสูงสุดได้ 2 ชั่วโมง");
        return;
      }

      setSelectedStartTime(times[start]);
      setSelectedEndTime(times[end]);
    } else {
      setSelectedStartTime(time);
      setSelectedEndTime(null);
    }
  };

  const handleDayPress = (day) => {
    const selected = day.dateString;
    setSelectedDate(selected);
  };

  const getMaxDate = () => {
    return moment(currentDate).add(3, 'days').format("YYYY-MM-DD");
  };

  const isTimeInRange = (time) => {
    if (!selectedStartTime || !selectedEndTime) return false;
    const startIndex = times.indexOf(selectedStartTime);
    const endIndex = times.indexOf(selectedEndTime);
    const currentIndex = times.indexOf(time);
    return currentIndex > startIndex && currentIndex < endIndex;
  };

  const isTimeInPast = (time) => {
    if (selectedDate !== currentDate) return false;
    const nowHour = moment().hour();
    const [hourStr] = time.split('.');
    const timeHour = parseInt(hourStr);
    return timeHour <= nowHour;
  };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? "#121212" : "#fff" }]}>
      <View style={styles.backbutton}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color="#E2F163" />
        </TouchableOpacity>

      </View>
      <Text style={styles.titleday}>เลือกวันที่</Text>
      <View style={styles.calendarContainer}>
        <Calendar
          onDayPress={handleDayPress}
          markedDates={{
            [selectedDate]: { selected: true, selectedColor: "#8E44AD", selectedTextColor: "#fff" },
          }}
          minDate={currentDate} 
          maxDate={getMaxDate()} 
          theme={{
            backgroundColor: darkMode ? "#121212" : "#FFFFFF",
            calendarBackground: darkMode ? "#121212" : "#FFFFFF",
            textSectionTitleColor: darkMode ? "#E2F163" : "#333",
            selectedDayBackgroundColor: "#8E44AD",
            selectedDayTextColor: "#fff",
            todayTextColor: "#E2F163",
            dayTextColor: darkMode ? "#ccc" : "#222",
            arrowColor: "#8E44AD",
            monthTextColor: "#8E44AD",
          }}
        />
      </View>

      <Text style={styles.title}>เลือกเวลา</Text>
      {isHoliday ? (
        <Text style={styles.alertText}>ไม่สามารถจองได้ เนื่องจากเป็นวันหยุด</Text>
      ) : (
        <View style={styles.timeContainer}>
          <ScrollView contentContainerStyle={styles.grid}>
            {times.map((time, index) => {
              const isSelected = selectedStartTime === time || selectedEndTime === time || isTimeInRange(time);
              const isPast = isTimeInPast(time);
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.timeBox,
                    isSelected && styles.selectedTime,
                    isPast && styles.disabledTime
                  ]}
                  onPress={() => handleTimeSelection(time)}
                  disabled={isHoliday || isPast}
                >
                  <Text
                    style={[
                      styles.timeText,
                      isSelected && styles.selectedTimeText,
                      isPast && styles.disabledTimeText
                    ]}
                  >
                    {time}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {selectedDate && (
        <View style={styles.selectedDetails}>
          <Text style={styles.selectedDetailsText}>วันที่เลือก: {selectedDate}</Text>
          {selectedStartTime && selectedEndTime ? (
            <Text style={styles.selectedDetailsText}>
              ช่วงเวลาที่จอง: {selectedStartTime} - {selectedEndTime}
            </Text>
          ) : (
            <Text style={styles.selectedDetailsText}>กรุณาเลือกช่วงเวลา</Text>
          )}
        </View>
      )}

      <TouchableOpacity 
        style={styles.confirmButton} 
        disabled={isHoliday || !selectedStartTime || !selectedEndTime}
        onPress={() => {
          if (court.name === "อาคารพลศึกษา 1") {
            navigation.navigate("BookingGym1", {
              selectedDate,
              selectedStartTime,   
              selectedEndTime,
              court
            });
          } else if (court.name === "อาคารพลศึกษา 3") {
            navigation.navigate("BookingGym3", {
              selectedDate,
              selectedStartTime,
              selectedEndTime,
              court
            });
          }
        }}
      >
        <Text style={styles.confirmText}>ยืนยันการจอง</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  calendarContainer: {
    marginBottom: 20,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#B3A0FF",
    padding: 10,
  },
  titleday: {
    fontSize: 24,
    color: "#E2F163",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  title: {
    fontSize: 24,
    color: "#E2F163",
    fontWeight: "bold",
    marginBottom: 20,
  },
  alertText: {
    color: "#ff9d9d",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  timeContainer: {
    backgroundColor: "#B3A0FF",
    borderRadius: 20,
    padding: 20,
    flex: 1,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
  },
  timeBox: {
    width: "30%",
    height: 50,
    borderRadius: 10,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#fff",
  },
  selectedTime: {
    backgroundColor: "#2E2E2E",
    borderColor: "#fff",
  },
  timeText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#121212",
  },
  selectedTimeText: {
    color: "#fff",
  },
  disabledTime: {
    backgroundColor: "#555",
    borderColor: "#777",
  },
  disabledTimeText: {
    color: "#aaa",
  },
  confirmButton: {
    backgroundColor: "#2E2E2E",
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    marginTop: 20,
    borderWidth: 2,
    borderColor: "#fff",
  },
  confirmText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  selectedDetails: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
  },
  selectedDetailsText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#121212",
  },

backbutton:{
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 40,
  marginBottom: 10,
},
});

export default TimeScreen;
