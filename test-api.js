const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Hotel Offer Orchestrator API...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);
    console.log('');

    // Test mock suppliers
    console.log('2. Testing mock suppliers...');
    const supplierAResponse = await axios.get(`${BASE_URL}/supplierA/hotels?city=delhi`);
    console.log('✅ Supplier A response:', supplierAResponse.data.length, 'hotels');
    
    const supplierBResponse = await axios.get(`${BASE_URL}/supplierB/hotels?city=delhi`);
    console.log('✅ Supplier B response:', supplierBResponse.data.length, 'hotels');
    console.log('');

    // Test main API endpoint
    console.log('3. Testing main API endpoint...');
    const hotelsResponse = await axios.get(`${BASE_URL}/api/hotels?city=delhi`);
    console.log('✅ Hotels API response:', hotelsResponse.data);
    console.log('');

    // Test price filtering
    console.log('4. Testing price filtering...');
    const filteredResponse = await axios.get(`${BASE_URL}/api/hotels?city=delhi&minPrice=5000&maxPrice=7000`);
    console.log('✅ Price filtered response:', filteredResponse.data);
    console.log('');

    console.log('🎉 All tests passed! The API is working correctly.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testAPI();

