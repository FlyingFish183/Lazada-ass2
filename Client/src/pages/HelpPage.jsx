// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { showSignUp } from '../components/features/model/signUpSlice';

const HelpPage = () => {
  const dispatch = useDispatch();
  
  // Handle customer signup (opens modal like in TopNav)
  const handleCustomerSignup = (e) => {
    e.preventDefault();
    dispatch(showSignUp());
  };
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            How can we help you today?
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Get started by choosing your role
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Customer Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-100 text-blue-600 mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">I'm a Shopper</h3>
              <p className="text-gray-600 mb-4">
                Shop millions of products with fast delivery and secure payments.
              </p>
              <div className="mt-4">
                <button
                  onClick={handleCustomerSignup}
                  className="text-blue-600 hover:text-blue-800 font-medium focus:outline-none"
                >
                  Register as Customer →
                </button>
              </div>
            </div>
          </div>

          {/* Seller Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-100 text-green-600 mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">I'm a Seller</h3>
              <p className="text-gray-600 mb-4">
                Start your online business and reach millions of customers.
              </p>
              <div className="mt-4">
                <Link
                  to="/seller/log"
                  className="text-green-600 hover:text-green-800 font-medium"
                >
                  Register as Seller →
                </Link>
              </div>
            </div>
          </div>

          {/* Shipper Card */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-100 text-purple-600 mb-4">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">I'm a Shipper</h3>
              <p className="text-gray-600 mb-4">
                Join our delivery network and earn money on your schedule.
              </p>
              <div className="mt-4">
                <Link
                  to="/shipper/log"
                  className="text-purple-600 hover:text-purple-800 font-medium"
                >
                  Register as Shipper →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">How do I track my order?</h3>
              <p className="mt-2 text-gray-600">
                You can track your order by going to 'My Orders' in your account dashboard. 
                Detailed tracking information will be available once your order has been shipped.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900">What payment methods do you accept?</h3>
              <p className="mt-2 text-gray-600">
                We accept various payment methods including credit/debit cards, bank transfers, 
                and popular e-wallets. All payments are processed securely.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900">How can I return a product?</h3>
              <p className="mt-2 text-gray-600">
                You can initiate a return through 'My Orders' within 7 days of delivery. 
                Please ensure the product is in its original condition with all tags attached.
              </p>
            </div>
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default HelpPage;
