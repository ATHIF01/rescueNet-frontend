import React, { useState } from "react";
import '../../assets/styles/userDonation.css';
import { supplyDonateApi } from "../../BackendConnection/allApi";

function SuppliesDonationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    deliveryMethod: "",
    categories: {
      food: false,
      clothing: false,
      medical: false,
      shelter: false,
      water: false,
      other: false
    },
    quantities: {
      food: "",
      clothing: "",
      medical: "",
      shelter: "",
      water: "",
      other: ""
    },
    otherDescription: "",
    estimatedValue: ""
  });

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      categories: { ...prev.categories, [name]: checked }
    }));
  };

  const handleQuantityChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      quantities: { ...prev.quantities, [name]: value }
    }));
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      name, email, phone, date, deliveryMethod,
      categories, quantities, otherDescription, estimatedValue
    } = formData;

    if (!name || !email || !phone || !date || !deliveryMethod || !image) {
      alert("Please complete all required fields.");
      return;
    }

    const data = new FormData();
    data.append("name", name);
    data.append("email", email);
    data.append("phone", phone);
    data.append("date", date);
    data.append("deliveryMethod", deliveryMethod);
    data.append("categories", JSON.stringify(categories));
    data.append("quantities", JSON.stringify(quantities));
    data.append("otherDescription", otherDescription);
    data.append("estimatedValue", estimatedValue);
    data.append("image", image);

    try {
      const result = await supplyDonateApi(data);
      if (result.status === 201) {
        alert("Donation submitted successfully");
        setFormData({
          name: "",
          email: "",
          phone: "",
          date: "",
          deliveryMethod: "",
          categories: {
            food: false,
            clothing: false,
            medical: false,
            shelter: false,
            water: false,
            other: false
          },
          quantities: {
            food: "",
            clothing: "",
            medical: "",
            shelter: "",
            water: "",
            other: ""
          },
          otherDescription: "",
          estimatedValue: ""
        });
        setImage(null);
      } else if (result.status === 406) {
        alert("Donation already submitted for this date and email.");
      }
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Failed to submit donation.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">Supplies Donation Form</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <input type="text" name="deliveryMethod" placeholder="Delivery Method" value={formData.deliveryMethod} onChange={handleChange} required />
        </div>

        <div>
          <h3>Categories *</h3>
          {Object.keys(formData.categories).map((key) => (
            <div key={key}>
              <label>
                <input type="checkbox" name={key} checked={formData.categories[key]} onChange={handleCategoryChange} /> {key}
              </label>
              {formData.categories[key] && (
                <input
                  type="text"
                  name={key}
                  value={formData.quantities[key]}
                  onChange={handleQuantityChange}
                  placeholder="Quantity & Description"
                  required
                />
              )}
            </div>
          ))}
        </div>

        {formData.categories.other && (
          <input type="text" name="otherDescription" placeholder="Other Category Description" value={formData.otherDescription} onChange={handleChange} required />
        )}

        <input type="number" name="estimatedValue" placeholder="Estimated Value (Optional)" value={formData.estimatedValue} onChange={handleChange} />

        <input type="file" onChange={handleFileChange} accept=".jpg,.jpeg,.png,.pdf" required />

        <button type="submit" className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-primary">Submit Supplies Donation</button>
      </form>
    </div>
  );
}

export default SuppliesDonationForm;
