import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const OnboardingScreen = () => {
    const navigation = useNavigation();
    
    // กำหนดสถานะของหน้าที่แสดง
    const [currentPage, setCurrentPage] = useState(0);

    // ข้อมูลของหน้าแนะนำ
    const pages = [
        {
            backgroundColor: '#e2f163',
            image: <Image source={require('../../assets/Screenshot2.png')} style={styles.image} />,
            title: <Text style={styles.title}>สมัครใช้งาน</Text>,
            subtitle: (
                <View>
                    <Text style={styles.subtitleText}>
                        <Text style={styles.tick}>✔️</Text> นิสิต
                    </Text>
                    <Text style={styles.subtitleText}>
                        <Text style={styles.tick}>✔️</Text> บุคคลภายนอก
                    </Text>
                </View>
            ),
        },
        {
            backgroundColor: '#e2f163',
            image: <Image source={require('../../assets/Screenshot1.png')} style={styles.image} />,
            title: <Text style={styles.title}>จอง</Text>,
            subtitle: (
                <View>
                    <Text style={styles.subtitleText}>
                        <Text style={styles.tick}>✔️</Text> ยิม1/ยิม3
                    </Text>
                    <Text style={styles.subtitleText}>
                        <Text style={styles.tick}>✔️</Text> 10:00-21.00
                    </Text>
                </View>
            ),
        },
        {
            backgroundColor: '#e2f163',
            image: (
                <Image 
                    source={require('../../assets/Screenshot3.png')} 
                    style={styles.image} 
                    resizeMode="contain" // ใช้ contain เพื่อให้ภาพย่อพอดี
                />
            ),
            title: <Text style={styles.title}>จ่าย</Text>,
            subtitle: <Text style={styles.subtitleText}>You ready !!</Text>,
        }
    ];

    // ฟังก์ชันเมื่อกดปุ่มไปหน้าถัดไป
    const handleNext = () => {
        if (currentPage < pages.length - 1) {
            // ถ้าไม่ใช่หน้าสุดท้าย ให้ไปที่หน้าถัดไป
            setCurrentPage(currentPage + 1);
        } else {
            // ถ้าผ่านทุกหน้าแล้ว ไปที่หน้า Home
            navigation.replace('Home');
        }
    };

    // ฟังก์ชันสำหรับ Skip ไปหน้า Home
    const handleSkip = () => {
        navigation.replace('Home');
    };

    return (
        <View style={styles.container}>
            <View style={[styles.page, { backgroundColor: pages[currentPage].backgroundColor }]}>
                {pages[currentPage].image}
                {pages[currentPage].title}
                {pages[currentPage].subtitle}
            </View>

            {/* ปุ่ม Next หรือ Go to App */}
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                <Text style={{ color: 'black', fontSize: 18 }}>
                    {currentPage === pages.length - 1 ? 'Go to App' : 'Next'}
                </Text>
            </TouchableOpacity>

            {/* ปุ่ม Skip อยู่ที่มุมขวาบน */}
           
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={{ color: '#9B75D8', fontSize: 18 ,  fontWeight: 'bold'}}>Skip {'-->'}</Text>
            </TouchableOpacity>

            {/* วงรีข้างล่าง */}
            <View style={styles.indicatorContainer}>
                {pages.map((page, index) => (
                    <View
                        key={index}
                        style={[ 
                            styles.indicator, 
                            currentPage === index ? styles.activeIndicator : styles.inactiveIndicator
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#e2f163',
    },
    page: {
        justifyContent: 'center',
        alignItems: 'center',
        flex: 1,
        marginBottom: 20,
    },
    image: {
        width: 300,
        height: 300,
        marginBottom: 10,
    },
    title: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 20,
        marginTop: 20, // เพิ่มช่องว่างด้านบนให้ title ขยับลงมา
    },
    
    subtitleText: {
        fontSize: 20,
        marginBottom: 15,
        textAlign: 'center',
        marginTop: 1, // เพิ่มช่องว่างด้านบนให้ subtitle ขยับลงมาจาก title
    },
    tick: {
        fontSize: 20,
        marginRight: 15,
    },
    nextButton: {
        position: 'absolute', // ใช้ position: 'absolute'
        right: 10, // ระยะห่างจากขอบขวา
        bottom: 20, // ระยะห่างจากขอบล่าง
        paddingHorizontal: 20, // เพิ่ม padding ด้านซ้ายและขวาของปุ่ม
        paddingVertical: 15,  // เพิ่ม padding ด้านบนและล่าง
        alignItems: 'center', // จัดตำแหน่งเนื้อหาให้อยู่กลาง
        justifyContent: 'center', // จัดตำแหน่งเนื้อหาให้อยู่กลาง
    },
    skipButton: {
        position: 'absolute', // ใช้ position: 'absolute'
        right: 10, // ระยะห่างจากขอบขวา
        top: 80, // ระยะห่างจากขอบบน
        paddingHorizontal: 20, // เพิ่ม padding ด้านซ้ายและขวาของปุ่ม
        paddingVertical: 10,  // เพิ่ม padding ด้านบนและล่าง
        alignItems: 'center', // จัดตำแหน่งเนื้อหาให้อยู่กลาง
        justifyContent: 'center', // จัดตำแหน่งเนื้อหาให้อยู่กลาง
    },
    indicatorContainer: {
        flexDirection: 'row', // จัดให้วงรีเรียงกันแนวนอน
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15, // เว้นระยะห่างจากปุ่ม
    },
    indicator: {
        width: 12,
        height: 12,
        borderRadius: 3, // ทำให้เป็นวงกลม
        margin: 5,
    },
    activeIndicator: {
        backgroundColor: '#9B75D8', // สีเมื่อวงรีถูกเลือก
    },
    inactiveIndicator: {
        backgroundColor: '#D3D3D3', // สีเมื่อวงรีไม่ได้ถูกเลือก
    },
});

export default OnboardingScreen;