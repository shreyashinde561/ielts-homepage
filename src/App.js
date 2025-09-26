import React from "react";

function App() {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
        <div className="text-2xl font-bold text-blue-600">IELTS Academy</div>
        <ul className="hidden md:flex gap-6 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Courses</li>
          <li className="hover:text-blue-600 cursor-pointer">Testimonials</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12 bg-blue-50">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Achieve Your Desired IELTS Band Score
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Join our expert-led courses and AI-powered practice sessions to boost your IELTS preparation.
          </p>
          <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md">
            Get Started
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1584697964194-8b7a8f63a67c"
          alt="IELTS preparation"
          className="w-full md:w-1/2 mt-8 md:mt-0 rounded-xl shadow-lg"
        />
      </section>

      {/* Features */}
      <section className="px-8 md:px-16 py-12 bg-white">
        <h2 className="text-3xl font-bold text-center mb-10">Our Features</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { title: "Speaking Practice", desc: "Live sessions to improve fluency and pronunciation." },
            { title: "Mock Tests", desc: "Simulate real exam conditions with timed mock tests." },
            { title: "AI Band Score", desc: "Instant feedback powered by AI to track your progress." },
          ].map((feature, index) => (
            <div
              key={index}
              className="shadow-md rounded-2xl hover:shadow-xl transition bg-white p-6"
            >
              <h3 className="text-xl font-semibold mb-3 text-blue-600">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-8 md:px-16 py-12 bg-blue-50">
        <h2 className="text-3xl font-bold text-center mb-10">What Our Students Say</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { name: "Aditi Sharma", review: "The mock tests felt just like the real exam. I scored 7.5 bands thanks to IELTS Academy!" },
            { name: "Rahul Verma", review: "AI feedback was super helpful in improving my writing and speaking skills." },
          ].map((testimonial, index) => (
            <div key={index} className="shadow-md rounded-2xl bg-white p-6">
              <p className="text-gray-700 italic mb-4">“{testimonial.review}”</p>
              <h4 className="font-semibold text-blue-600">- {testimonial.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 px-8 md:px-16">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">IELTS Academy</h3>
            <p>Your trusted partner in IELTS success.</p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2">
              <li>Home</li>
              <li>Courses</li>
              <li>Testimonials</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-3">Contact Us</h3>
            <p>Email: info@ieltsacademy.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        <div className="text-center mt-6 text-gray-500 text-sm">
          © 2025 IELTS Academy. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default App;