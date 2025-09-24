import { useState } from "react";

const AddHotel = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    rating: "",
    reviews: "",
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: "",
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: "",
  });
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]:  type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to add hotel.");
      }

      const data = await response.json();
      console.log("Hotel Added:", data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Hotel</h2>

      <label>Name:</label>
      <br />
      <input name="name" value={formData.name} onChange={handleChange} required />
      <br /><br />

      <label>Category:</label>
      <br />
      <select name="category" value={formData.category} onChange={handleChange} required>
        <option value="">Select Category</option>
        <option value="Budget">Budget</option>
        <option value="Mid-Range">Mid-Range</option>
        <option value="Luxury">Luxury</option>
        <option value="Boutique">Boutique</option>
        <option value="Resort">Resort</option>
        <option value="Other">Other</option>
      </select>
      <br /><br />

      <label>Location:</label>
      <br />
      <input name="location" value={formData.location} onChange={handleChange} required />
      <br /><br />

      <label>Rating (0-5):</label>
      <br />
      <input type="number" name="rating" min="0" max="5" value={formData.rating} onChange={handleChange} />
      <br /><br />

      <label>Reviews:</label>
      <br />
      <input name="reviews" value={formData.reviews} onChange={handleChange} />
      <br /><br />

      <label>Website:</label>
      <br />
      <input name="website" value={formData.website} onChange={handleChange} />
      <br /><br />

      <label>Phone Number:</label>
      <br />
      <input name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
      <br /><br />

      <label>Check In Time:</label>
      <br />
      <input name="checkInTime" value={formData.checkInTime} onChange={handleChange} required />
      <br /><br />

      <label>Check Out Time:</label>
      <br />
      <input name="checkOutTime" value={formData.checkOutTime} onChange={handleChange} required />
      <br /><br />

      <label>Amenities (comma separated):</label>
      <br />
      <input name="amenities" value={formData.amenities} onChange={handleChange} />
      <br /><br />

      <label>Price Range:</label>
      <br />
      <select name="priceRange" value={formData.priceRange} onChange={handleChange}>
        <option value="">Select Price Range</option>
        <option value="$$ (11-30)">$$ (11-30)</option>
        <option value="$$$ (31-60)">$$$ (31-60)</option>
        <option value="$$$$ (61+)">$$$$ (61+)</option>
        <option value="Other">Other</option>
      </select>
      <br /><br />

      <label>Reservations Needed:</label>
      <br />
        <input type="checkbox" name="reservationsNeeded" checked={formData.reservationsNeeded} onChange={handleChange} /> 
        <br />
      <label>Parking Available:</label>
      <br />
      <input type="checkbox" name="isParkingAvailable" checked={formData.isParkingAvailable} onChange={handleChange} /> <br />

      <label>Wifi Available</label>
      <br />
      <input type="checkbox" name="isWifiAvailable" checked={formData.isWifiAvailable} onChange={handleChange} /> <br />
      
      <label>Pool Available</label>
      <br />
      <input type="checkbox" name="isPoolAvailable" checked={formData.isPoolAvailable} onChange={handleChange} /> <br />
      
      <label>Spa Available</label>
      <br />
      <input type="checkbox" name="isSpaAvailable" checked={formData.isSpaAvailable} onChange={handleChange} /> <br />
      
      <label>Restaurant Available</label>
      <br />
      <input type="checkbox" name="isRestaurantAvailable" checked={formData.isRestaurantAvailable} onChange={handleChange} /> 
      <br /><br />

      <label>Photos:</label>
      <br />
      <input name="photos" value={formData.photos} onChange={handleChange} />
      <br /><br />

      <button type="submit">Add Hotel</button>
    </form>
  );
};

export default AddHotel;
