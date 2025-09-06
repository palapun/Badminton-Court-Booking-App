import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { alertsData } from '../constants/alerts';
import { useTheme, ThemeToggleButton } from '../context/ThemeContext';

const CalendarScreen = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [alerts, setAlerts] = useState([]);
  const navigation = useNavigation();
  const { darkMode } = useTheme();

  const handleDayPress = (day) => {
    const date = day.dateString;
    setSelectedDate(date);
    setAlerts(alertsData[date] || []);
  };

  const markedDates = Object.keys(alertsData).reduce((acc, date) => {
    acc[date] = {
      selected: date === selectedDate,
      marked: true,
      selectedColor: '#B3A0FF',
      disabled: true,
    };
    return acc;
  }, {});

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: darkMode ? '#121212' : '#f2f2f2' },
      ]}
    >
      <ThemeToggleButton />

      <Calendar
        onDayPress={handleDayPress}
        minDate={'2025-01-01'}
        maxDate={'2025-12-31'}
        markedDates={markedDates}
        theme={{
          backgroundColor: darkMode ? '#121212' : '#fff',
          calendarBackground: darkMode ? '#121212' : '#fff',
          selectedDayBackgroundColor: '#B3A0FF',
          selectedDayTextColor: '#fff',
          todayTextColor: '#E2F163',
          dayTextColor: darkMode ? '#fff' : '#222',
          textDisabledColor: darkMode ? '#555' : '#aaa',
          arrowColor: '#E2F163',
          monthTextColor: '#E2F163',
          textSectionTitleColor: darkMode ? '#aaa' : '#666',
        }}
      />

      {selectedDate ? (
        <View
          style={[
            styles.alertBox,
            { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' },
          ]}
        >
          <Text style={[styles.alertTitle, { color: '#121212' }]}>
            แจ้งเตือนวันที่ {selectedDate}
          </Text>
          {alerts.length === 0 ? (
            <Text style={[styles.noAlert, { color: '#444' }]}>
              ไม่มีการแจ้งเตือน
            </Text>
          ) : (
            <FlatList
              data={alerts}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item }) => (
                <View style={styles.alertItem}>
                  <Text style={[styles.alertText, { color: '#121212' }]}>
                    {item.message}
                  </Text>
                </View>
              )}
            />
          )}
        </View>
      ) : (
        <Text
          style={[
            styles.selectPrompt,
            { color: darkMode ? '#E2F163' : '#4a148c' },
          ]}
        >
          กรุณาเลือกวันที่ในปฏิทิน
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 60,
  },
  alertBox: {
    marginTop: 20,
    padding: 16,
    borderRadius: 16,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  alertItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 6,
  },
  alertText: {
    fontSize: 16,
  },
  noAlert: {
    fontStyle: 'italic',
  },
  selectPrompt: {
    marginTop: 20,
    textAlign: 'center',
    fontSize: 16,
  },
});

export default CalendarScreen;
