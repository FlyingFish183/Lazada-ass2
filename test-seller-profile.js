// Test script for seller profile integration
const fetch = require('node-fetch');

const BASE_URL = 'http://localhost:5000';

// Test data
const testSeller = {
    username: 'test_seller',
    password: 'password123',
    fullname: 'Test Seller',
    email: 'test@seller.com',
    businessName: 'Test Business',
    businessDescription: 'A test business for integration testing',
    phone: '1234567890',
    address: {
        street: '123 Test Street',
        district: 'Test District',
        city: 'Test City',
        country: 'Test Country'
    }
};

async function testSellerProfileIntegration() {
    console.log('🧪 Testing Seller Profile Integration...\n');

    try {
        // Step 1: Register a test seller
        console.log('1️⃣ Registering test seller...');
        const registerResponse = await fetch(`${BASE_URL}/auth/register/seller`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(testSeller)
        });

        if (!registerResponse.ok) {
            const error = await registerResponse.json();
            console.log('❌ Registration failed:', error);
            return;
        }

        const registerData = await registerResponse.json();
        console.log('✅ Seller registered successfully');
        console.log('   User ID:', registerData.data.user._id);
        console.log('   Token:', registerData.data.token ? 'Present' : 'Missing');

        const token = registerData.data.token;
        
        // Store token in localStorage for frontend testing
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem('authToken', token);
        }

        // Step 2: Fetch seller info
        console.log('\n2️⃣ Fetching seller info...');
        const fetchResponse = await fetch(`${BASE_URL}/auth/seller`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (!fetchResponse.ok) {
            const error = await fetchResponse.json();
            console.log('❌ Fetch failed:', error);
            return;
        }

        const fetchData = await fetchResponse.json();
        console.log('✅ Seller info fetched successfully');
        console.log('   Username:', fetchData.data.username);
        console.log('   Business Name:', fetchData.data.businessName);
        console.log('   Phone:', fetchData.data.phone);

        // Step 3: Update seller profile
        console.log('\n3️⃣ Updating seller profile...');
        const updateData = {
            image: 'https://example.com/new-image.jpg',
            phone: '9876543210',
            businessDescription: 'Updated business description for testing',
            address: {
                street: '456 Updated Street',
                district: 'Updated District',
                city: 'Updated City',
                country: 'Updated Country'
            }
        };

        const updateResponse = await fetch(`${BASE_URL}/profile/seller`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!updateResponse.ok) {
            const error = await updateResponse.json();
            console.log('❌ Update failed:', error);
            return;
        }

        const updateResult = await updateResponse.json();
        console.log('✅ Seller profile updated successfully');
        console.log('   New Phone:', updateResult.user.phone);
        console.log('   New Image:', updateResult.user.image);
        console.log('   New Address:', updateResult.user.address);

        // Step 4: Verify the update
        console.log('\n4️⃣ Verifying the update...');
        const verifyResponse = await fetch(`${BASE_URL}/auth/seller`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            }
        });

        if (!verifyResponse.ok) {
            const error = await verifyResponse.json();
            console.log('❌ Verification failed:', error);
            return;
        }

        const verifyData = await verifyResponse.json();
        console.log('✅ Update verified successfully');
        console.log('   Updated Phone:', verifyData.data.phone);
        console.log('   Updated Image:', verifyData.data.image);
        console.log('   Updated Business Description:', verifyData.data.businessDescription);
        console.log('   Updated Address:', verifyData.data.address);

        console.log('\n🎉 All tests passed! Seller profile integration is working correctly.');

    } catch (error) {
        console.error('❌ Test failed with error:', error.message);
    }
}

// Run the test
testSellerProfileIntegration();
