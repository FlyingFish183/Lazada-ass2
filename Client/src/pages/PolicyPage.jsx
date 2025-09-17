// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from 'react';
import { Link } from 'react-router-dom';

const PolicyPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Policies
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Learn about our terms, privacy, and policies
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg overflow-hidden mb-8">
          <div className="p-6">
            {/* Terms of Service */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Terms of Service</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-700 mb-4">
                  By accessing and using our platform, you accept and agree to be bound by these Terms of Service. 
                  These terms apply to all visitors, users, and others who access or use our service.
                </p>
                <h3 className="text-lg font-semibold mt-4 mb-2">1.1 User Responsibilities</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>You must be at least 18 years old to use our service.</li>
                  <li>You are responsible for maintaining the confidentiality of your account.</li>
                  <li>You agree not to use the service for any illegal activities.</li>
                  <li>You must not transmit any harmful code or content.</li>
                </ul>
              </div>
            </section>

            {/* Privacy Policy */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Privacy Policy</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-700 mb-4">
                  We are committed to protecting your privacy. This Privacy Policy explains how we collect, 
                  use, and disclose your personal information when you use our service.
                </p>
                <h3 className="text-lg font-semibold mt-4 mb-2">2.1 Information We Collect</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Personal information (name, email, address, etc.)</li>
                  <li>Payment and transaction information</li>
                  <li>Usage data and analytics</li>
                  <li>Cookies and tracking technologies</li>
                </ul>
              </div>
            </section>

            {/* Return & Refund Policy */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Return & Refund Policy</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-700 mb-4">
                  We want you to be completely satisfied with your purchase. If you're not, we're here to help.
                </p>
                <h3 className="text-lg font-semibold mt-4 mb-2">3.1 Returns</h3>
                <p className="text-gray-700 mb-4">
                  You have 7 days from the date of delivery to initiate a return. Items must be in their original 
                  condition with all tags attached. Some products may not be eligible for return.
                </p>
                <h3 className="text-lg font-semibold mt-4 mb-2">3.2 Refunds</h3>
                <p className="text-gray-700">
                  Once we receive your returned item, we will inspect it and notify you of the status of your refund. 
                  If approved, the refund will be processed to your original method of payment within 5-7 business days.
                </p>
              </div>
            </section>

            {/* Shipping Policy */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Shipping Policy</h2>
              <div className="prose prose-blue max-w-none">
                <p className="text-gray-700 mb-4">
                  We offer various shipping options to meet your needs. Please review our shipping policy below.
                </p>
                <h3 className="text-lg font-semibold mt-4 mb-2">4.1 Shipping Options</h3>
                <ul className="list-disc pl-5 space-y-2 text-gray-700">
                  <li>Standard Shipping: 3-5 business days</li>
                  <li>Express Shipping: 1-2 business days</li>
                  <li>Free shipping on orders over $50</li>
                </ul>
                <p className="text-gray-700 mt-4">
                  For international orders, additional customs and taxes may apply. These charges are the 
                  responsibility of the customer.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="mt-12 pt-6 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about these policies, please contact us at:
              </p>
              <div className="bg-blue-50 p-4 rounded-md">
                <p className="text-blue-700">
                  Email: support@lazada-clone.com<br />
                  Phone: (123) 456-7890<br />
                  Address: 123 E-commerce Street, Digital City, 10000
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PolicyPage;
