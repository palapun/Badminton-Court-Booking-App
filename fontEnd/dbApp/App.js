// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import OnboardingScreen from "./src/screens/OnboardingScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import GymScreen from "./src/screens/GymScreen";
import BookingHisScreen from "./src/screens/BookingHistoryScreen";
import CalendarScreen from "./src/screens/CalendarScreen";
import ContactPage from "./src/screens/ContactPage";
import HomeScreen from "./src/screens/HomeScreen";
import { ThemeProvider } from "./src/context/ThemeContext";
import BookingGym1 from "./src/screens/BookingGym1";
import BookingGym3 from "./src/screens/BookingGym3";
import TimeScreen from "./src/screens/TimeScreen";
import CalendarSceen from "./src/screens/CalendarScreen";
import PaymentScreen from "./src/screens/PaymentScreen";
import BookingDetailScreen from "./src/screens/BookingDetailScreen";
import ChangePasswordScreen from "./src/screens/ChangePasswordScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTab = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ color, size }) => {
        let iconName;
        if (route.name === "Home") {
          iconName = "home-outline";
        } else if (route.name === "BookingHistory") {
          iconName = "document-text-outline";
        } else if (route.name === "Calendar") {
          iconName = "calendar-outline";
        } else if (route.name === "Contact") {
          iconName = "call-outline";
        } else if (route.name === "Profile") {
          iconName = "person-outline";
        }
        return <Ionicons name={iconName} size={size} color={color} />;
      },
      tabBarActiveTintColor: "#E2F163",
      tabBarInactiveTintColor: "Black",
      tabBarStyle: {
        backgroundColor: "#B3A0FF",
        paddingBottom: 10,
        height: 60,
      },
    })}
  >
    <Tab.Screen
      name="Home"
      component={GymScreen}
      options={{ title: "หน้าแรก", headerShown: false }}
    />
    <Tab.Screen
      name="BookingHistory"
      component={BookingHisScreen}
      options={{ title: "ประวัติการจอง", headerShown: false }}
    />
    <Tab.Screen
      name="Calendar"
      component={CalendarScreen}
      options={{ title: "ปฏิทิน", headerShown: false }}
    />
    <Tab.Screen
      name="Contact"
      component={ContactPage}
      options={{ title: "ติดต่อ", headerShown: false }}
    />
    <Tab.Screen
      name="Profile"
      component={ProfileScreen}
      options={{ title: "ข้อมูลส่วนตัว", headerShown: false }}
    />
  </Tab.Navigator>
);

const App = () => {
  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/*  หน้าก่อนเข้าสู่ระบบ */}
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="RegisterScreen" component={RegisterScreen} />

          {/*  หน้าที่มีแถบด้านล่างทั้งหมด */}
          <Stack.Screen name="MainTab" component={MainTab} />
          <Stack.Screen name="Profile" component={ProfileScreen} />
          <Stack.Screen name="Contact" component={ContactPage} />
          <Stack.Screen name="GymScreen" component={GymScreen} />
          
          {/*  หน้าจองสนาม */} 
          <Stack.Screen name="CalendarScreen" component={CalendarSceen} />
          <Stack.Screen name="TimeScreen" component={TimeScreen} />
          <Stack.Screen name="BookingGym1" component={BookingGym1} />  
          <Stack.Screen name="BookingGym3" component={BookingGym3} />
          <Stack.Screen name="Payment" component={PaymentScreen} />
          <Stack.Screen name="BookingDetail" component={BookingDetailScreen} />

          {/*  หน้าแก้ไขข้อมูลส่วนตัว */}
          <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
          
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
};

export default App;
