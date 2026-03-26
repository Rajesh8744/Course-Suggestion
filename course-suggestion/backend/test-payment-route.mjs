import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const testPayment = async () => {
  try {
    console.log('--- Testing Payment Flow ---');
    
    // Note: Needs a valid token and user. This is just to check if the route is mounted.
    const res = await axios.get(`${API_URL}/payments/status/67e2b1234567890123456789`);
    console.log('Status Check (Unauthenticated):', res.status);
  } catch (err) {
    if (err.response?.status === 401) {
      console.log('SUCCESS: Payments route is mounted and protected (401 Unauthorized as expected).');
    } else {
      console.error('ERROR: Unexpected result:', err.response?.status || err.message);
    }
  }
};

testPayment();
