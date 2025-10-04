import React, { useState } from 'react';

// A simple Icon component for SVG display
const Icon = ({ path, className = "w-6 h-6" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

// Individual form field component for reusability
const FormField = ({ id, label, type = "text", placeholder, value, onChange, isTextArea = false }) => {
  const commonProps = {
    id: id,
    name: id,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    required: true,
    className: "w-full px-4 py-3 bg-white/80 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition duration-300"
  };

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-gray-700 mb-2 block">
        {label}
      </label>
      {isTextArea ? (
        <textarea {...commonProps} rows="5"></textarea>
      ) : (
        <input type={type} {...commonProps} />
      )}
    </div>
  );
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const contactDetails = [
    {
      icon: <Icon path="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />,
      text: "123 Sweet Street, Pastryville, CA 90210",
    },
    {
      icon: <Icon path="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />,
      text: "+1 (555) 123-4567",
    },
    {
      icon: <Icon path="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />,
      text: "hello@cakeshop.com",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // In a real app, this function would send the data to a server or API.
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you for your message! We'll be in touch soon. 🍰");
    // Reset form after submission
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-rose-50 min-h-screen font-sans">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 tracking-tight">Get in Touch</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you! Whether it's a question about an order, a custom cake inquiry, or just to say hello.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          
          {/* Contact Information & Form */}
          <div className="lg:col-span-3">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField id="name" label="Full Name" placeholder="Your Name" value={formData.name} onChange={handleChange} />
                <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} />
                <FormField id="subject" label="Subject" placeholder="What can we help with?" value={formData.subject} onChange={handleChange} />
                <FormField id="message" label="Message" placeholder="Write your message here..." value={formData.message} onChange={handleChange} isTextArea={true} />
                
                <div>
                  <button 
                    type="submit" 
                    className="w-full bg-pink-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-transform transform hover:scale-105 duration-300"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Map & Details */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Our Details</h3>
              <div className="space-y-5">
                {contactDetails.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 text-pink-600 mt-1">{detail.icon}</div>
                    <span className="text-gray-700">{detail.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl shadow-lg overflow-hidden h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.250553188599!2d-122.4194156846816!3d37.78492067975871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808c1e8f2e31%3A0x6bfe2a3339f886a!2sTartine%20Bakery!5e0!3m2!1sen!2sus!4v1678886565432!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cake Shop Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}