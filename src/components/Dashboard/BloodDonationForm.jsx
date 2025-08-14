import React, { useState } from "react";
import '../../assets/styles/userDonation.css';
import { bloodDonateApi } from "../../BackendConnection/allApi";

function BloodDonationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    bloodType: "",
    date: "",
    location: "",
    unit: "",
    note: "",
    image: null
  });

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const bloodDonationReport = async (e) => {
    e.preventDefault(); // ⛔ prevents page refresh
    const { name, email, phoneNumber, bloodType, date, location, unit, note, image } = formData;

    if (!name || !email || !phoneNumber || !bloodType || !date || !location || !unit || !note || !image) {
      alert("Please fill the form completely");
      return;
    }

    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("phoneNumber", phoneNumber);
    data.append("bloodType", bloodType);
    data.append("date", date);
    data.append("location", location);
    data.append("unit", unit);
    data.append("note", note);
    data.append("image", image);

    try {
      const result = await bloodDonateApi(data);
      if (result.status === 201) {
        alert(result.data);
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          bloodType: "",
          date: "",
          location: "",
          unit: "",
          note: "",
          image: null
        });
      } else if (result.status === 406) {
        alert("Report already exists");
      }
    } catch (err) {
      console.error("Error submitting report:", err);
      alert("Failed to submit report");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center text-red-600">Blood Donation Form</h1>

      <form className="space-y-4">
        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          <input type="tel" placeholder="Phone Number" value={formData.phoneNumber} onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} required />
          <select value={formData.bloodType} onChange={(e) => setFormData({...formData, bloodType: e.target.value})} required>
            <option value="">Select Blood Type</option>
            <option value="A+">A+</option>
            <option value="B+">B+</option>
            <option value="O+">O+</option>
            {/* Add all types */}
          </select>
          <input type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
          <input type="text" placeholder="Location" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required />
          <input type="number" placeholder="Units" value={formData.unit} onChange={(e) => setFormData({...formData, unit: e.target.value})} required />
        </div>

        {/* Notes and File Upload */}
        <textarea placeholder="Medical Notes" value={formData.note} onChange={(e) => setFormData({...formData, note: e.target.value})}></textarea>
        <input type="file" onChange={handleImageChange} accept="image/*" required />

        {/* Submit Button with onClick */}
        <button
          onClick={bloodDonationReport}
          className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2"
        >
          Submit Blood Donation
        </button>
      </form>
    </div>
  );
}

export default BloodDonationForm;
