import { useState } from "react";
import AddressAutocomplete from "../../Components/Property/AddressAutocomplete";
import ImageUploader from "../../Components/property/ImageUploader";

function AddPropertyPage() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    rent: "",
    deposit: "",
    available: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Property Submitted Successfully!");
    console.log(formData);
  };

  return (
    <div className="container">

      <h1> List Your Property</h1>

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="title"
          placeholder="Property Title"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <select name="propertyType" onChange={handleChange}>
          <option value="">Select Property Type</option>
          <option>Apartment</option>
          <option>House</option>
          <option>Villa</option>
        </select>

        <div className="row">
          <input
            type="number"
            name="bedrooms"
            placeholder="Bedrooms"
            onChange={handleChange}
          />

          <input
            type="number"
            name="bathrooms"
            placeholder="Bathrooms"
            onChange={handleChange}
          />
        </div>

        <div className="row">
          <input
            type="number"
            name="rent"
            placeholder="Monthly Rent"
            onChange={handleChange}
          />

          <input
            type="number"
            name="deposit"
            placeholder="Deposit"
            onChange={handleChange}
          />
        </div>

        <h3>Amenities</h3>
        <div className="amenities">
          <label><input type="checkbox" name="amenities" value="parking" /> Parking</label><br/>
          <label><input type="checkbox" name="amenities" value="gym" /> Gym</label><br/>
          <label><input type="checkbox" name="amenities" value="pool" /> Pool</label><br/>
          <label><input type="checkbox" name="amenities" value="balcony" /> Balcony</label>
        </div>

        {/* <AddressAutocomplete />

        <label className="toggle">
          <input
            type="checkbox"
            name="available"
            onChange={handleChange}
          />
          Available
        </label> */}

        <ImageUploader />

        <button type="submit" className="btn">
          Submit Property
        </button>

      </form>
    </div>
  );
}

export default AddPropertyPage;