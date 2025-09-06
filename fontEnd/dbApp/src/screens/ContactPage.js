import React from 'react';
import { View, Text, Linking, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { useTheme } from '../context/ThemeContext'; // เพิ่ม useTheme

export default function ContactPage() {
  const { darkMode } = useTheme(); // ใช้ darkMode จาก context

  const copyToClipboard = (text) => {
    Clipboard.setStringAsync(text);
    Alert.alert("คัดลอกแล้ว", "เบอร์โทรศัพท์ถูกคัดลอกแล้ว");
  };

  const openLink = async (url) => {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert("เกิดข้อผิดพลาด", "ไม่สามารถเปิดลิงก์นี้ได้");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <Text style={[styles.title, { color: darkMode ? '#E2F163' : '#4a148c' }]}>Contact Us</Text>
      <Text style={[styles.subtitle, { color: darkMode ? '#C3A5FF' : '#555' }]}>How Can We Help You?</Text>
      
      <View style={styles.contactContainer}>
        <View style={[styles.contactItem, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}>
          <FontAwesome name="phone" size={28} color="#A855F7" />
          <Text style={[styles.text, { color: darkMode ? '#2E2E2E' : '#2E2E2E' }]}>Tel: 034-355570</Text>
          <TouchableOpacity onPress={() => copyToClipboard('034-355570')} style={styles.copyButton}>
            <FontAwesome name="copy" size={24} color="#A855F7" />
          </TouchableOpacity>
        </View>

        <View style={[styles.contactItem, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}>
          <FontAwesome name="envelope" size={28} color="#A855F7" />
          <Text style={[styles.text, { color: darkMode ? '#2E2E2E' : '#2E2E2E' }]}>-</Text>
        </View>

        <View style={[styles.contactItem, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}>
          <FontAwesome name="map-marker" size={28} color="#A855F7" />
          <Text style={[styles.text, { color: darkMode ? '#2E2E2E' : '#2E2E2E' }]}>
            กองบริหารการกีฬา ท่องเที่ยว และศิลปวัฒนธรรม{'\n'}
            มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน{'\n'}
            อาคารพลศึกษา 2 เลขที่ 1 หมู่ 6 ต.กำแพงแสน{'\n'}
            อ.กำแพงแสน จ.นครปฐม 73140
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.contactItem, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}
          onPress={() => openLink('https://www.facebook.com/membersport')}
        >
          <FontAwesome name="facebook" size={28} color="#A855F7" />
          <Text style={[styles.text, styles.link]}>Facebook</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.contactItem, { backgroundColor: darkMode ? '#B3A0FF' : '#EBD8FF' }]}
          onPress={() => openLink('https://stac.kps.ku.ac.th/badmintonfield.php')}
        >
          <FontAwesome name="globe" size={28} color="#A855F7" />
          <Text style={[styles.text, styles.link]}>Website</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    position: 'absolute',
    top: 20,
    left: 20,
    paddingTop: 30,
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    position: 'absolute',
    top: 145,
  },
  contactContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 180,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    width: '100%',
    marginVertical: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  text: {
    fontSize: 16,
    marginLeft: 15,
    flexShrink: 1,
    fontWeight: '600',
  },
  link: {
    textDecorationLine: 'underline',
    color: '#4a148c',
  },
  copyButton: {
    marginLeft: 'auto',
    backgroundColor: '#fff',
    padding: 6,
    borderRadius: 8,
  },
});
