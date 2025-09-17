// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: Jayden Bolth
// # ID: s4104354

import React from 'react';
import { FaGithub, FaLinkedin, FaUserGraduate } from 'react-icons/fa';

const teamMembers = [
  {
    name: 'Jayden Bolth',
    role: 'Frontend-Backend Developer',
    bio: 's4104354',
    avatar: 'https://ui-avatars.com/api/?name=Jaden+Both&background=random',
    github: 'https://github.com/jadenboth',
    linkedin: 'https://linkedin.com/in/jadenboth'
  },
  {
    name: 'Park Chang Yong',
    role: 'Frontend-Backend Developer',
    bio: 's4021263',
    avatar: 'https://ui-avatars.com/api/?name=Park+ChangYong&background=random',
    github: 'https://github.com/parkchangyong',
    linkedin: 'https://linkedin.com/in/parkchangyong'
  },
  {
    name: 'Le Hung',
    role: 'Frontend-Backend Developer',
    bio: 's4061665',
    avatar: 'https://ui-avatars.com/api/?name=Le+Hung&background=random',
    github: 'https://github.com/lehung',
    linkedin: 'https://linkedin.com/in/lehung'
  },
  {
    name: 'Nguyen Huynh Minh Nhu',
    role: 'Frontend-Backend Developer',
    bio: 's4104540',
    avatar: 'https://ui-avatars.com/api/?name=Nguyen+Nhu&background=random',
    github: 'https://github.com/minhnhu',
    linkedin: 'https://linkedin.com/in/minhnhu'
  }
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Course Information */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
            About Our Team
          </h1>
          <div className="mt-6 flex items-center justify-center space-x-4">
            <FaUserGraduate className="h-8 w-8 text-indigo-600" />
            <p className="text-xl text-gray-600">
              Full Stack Development Course - Lecturer: Bao Ho
            </p>
            <img  className = "w-20 h-20 rounded-full"src="https://rmit.instructure.com/images/thumbnails/43575484/Omwi0KmbtZZ7Dpdjjer7gkjazOY2EnZIICUWjgpW" alt="" />
          </div>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            We are a passionate team of developers working together to build amazing web applications.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="h-48 bg-gray-200 flex items-center justify-center">
                <img
                  className="h-full w-full object-cover"
                  src={member.avatar}
                  alt={member.name}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900">{member.name}</h3>
                <p className="text-indigo-600">{member.role}</p>
                <p className="mt-2 text-gray-600">{member.bio}</p>
                <div className="mt-4 flex space-x-4">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-gray-700"
                    aria-label={`${member.name}'s GitHub`}
                  >
                    <FaGithub className="h-6 w-6" />
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-blue-600"
                    aria-label={`${member.name}'s LinkedIn`}
                  >
                    <FaLinkedin className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Course Details */}
        <div className="mt-20 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
            About the Course
          </h2>
          <div className="prose prose-lg text-gray-600 max-w-4xl mx-auto">
            <p>
              This project was developed as part of the Full Stack Development course under the guidance of our lecturer, Bao Ho. 
              The course covers both frontend and backend technologies, teaching students how to build complete web applications 
              from the ground up.
            </p>
            <p className="mt-4">
              Our team has worked collaboratively to create this e-commerce platform, implementing modern web development 
              practices and technologies to deliver a seamless shopping experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
