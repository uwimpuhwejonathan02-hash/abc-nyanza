import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800">
          About ABC Company
        </h1>

        <div className="bg-white p-8 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Our Story</h2>
          <p className="text-gray-600 mb-6">
            ABC Company is a leading software development firm located in Nyanza District,
            Southern Province, Rwanda. We specialize in creating innovative digital solutions
            that drive business growth and technological advancement.
          </p>
          <p className="text-gray-600">
            Founded with a vision to bridge the digital divide in our region, we have been
            at the forefront of technological innovation, delivering high-quality software
            solutions to clients across various industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">Our Mission</h3>
            <p className="text-gray-600">
              To empower businesses and individuals through innovative software solutions,
              fostering digital transformation and sustainable growth in our community.
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-blue-600">Our Vision</h3>
            <p className="text-gray-600">
              To be the premier software development company in Rwanda, recognized for
              excellence, innovation, and commitment to client success.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
