// Test authentication flow
import axios from 'axios';

const baseURL = 'http://localhost:5000/api';

async function testAuth() {
  try {
    console.log('Testing authentication...');
    
    // Test 1: Register a new student
    console.log('\n1. Testing student registration...');
    const registerData = {
      name: 'Test Student',
      email: 'test.student@example.com',
      password: 'password123',
      role: 'student'
    };
    
    try {
      const registerRes = await axios.post(`${baseURL}/auth/register`, registerData);
      console.log('✅ Registration successful:', registerRes.data);
    } catch (err) {
      if (err.response?.data?.message === 'User already exists with this email') {
        console.log('ℹ️  User already exists, proceeding to login test...');
      } else {
        console.log('❌ Registration failed:', err.response?.data || err.message);
        return;
      }
    }
    
    // Test 2: Login with the registered student
    console.log('\n2. Testing student login...');
    const loginData = {
      email: 'test.student@example.com',
      password: 'password123'
    };
    
    try {
      const loginRes = await axios.post(`${baseURL}/auth/login`, loginData);
      console.log('✅ Login successful:', loginRes.data);
    } catch (err) {
      console.log('❌ Login failed:', err.response?.data || err.message);
    }
    
    // Test 3: Login with admin-created student (if exists)
    console.log('\n3. Testing login with admin-created account...');
    const adminCreatedLogin = {
      email: 'admin.student@example.com',
      password: 'Pass@123'
    };
    
    try {
      const adminLoginRes = await axios.post(`${baseURL}/auth/login`, adminCreatedLogin);
      console.log('✅ Admin-created login successful:', adminLoginRes.data);
    } catch (err) {
      console.log('❌ Admin-created login failed:', err.response?.data || err.message);
    }
    
  } catch (error) {
    console.error('Test failed:', error.message);
  }
}

testAuth();
