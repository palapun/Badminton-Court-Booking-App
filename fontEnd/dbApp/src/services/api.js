import axios from 'axios';

const API_URL = "http://192.168.0.252:5000";

// สมัครสมาชิก
export const registerUser = async (username, password) => {
    try {
        const response = await axios.post(`${API_URL}/register`, {
            username,
            password,
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || "Error registering user");
    }
};

// เข้าสู่ระบบ
export const LoginUser = async (username, password) => {
    try {
        const response = await axios.post(`${API_URL}/login`, {
            username,
            password,
        });
        return response.data.token;
    } catch (error) {
        throw new Error(error.response?.data?.message || "Invalid Login");
    }
};

// เปลี่ยนรหัสผ่าน
export const changePassword = async (currentPassword, newPassword) => {
    try {
        const response = await axios.post(`${API_URL}/change-password`, {
            currentPassword,
            newPassword,
        });
        return response.data;
    } catch (error) {
        throw new Error(error.response?.data?.message || "Error changing password");
    }
};