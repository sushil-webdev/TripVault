import { useState, useEffect } from "react";

function TripForm({ onAddTrip, onUpdateTrip, editingTrip }) {
  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    description: "",
    rating: 1,
  });

  const [image, setImage] = useState(null);

  useEffect(() => {
    if (editingTrip) {
      setFormData({
        title: editingTrip.title,
        destination: editingTrip.destination,
        startDate: editingTrip.startDate.split("T")[0],
        endDate: editingTrip.endDate.split("T")[0],
        budget: editingTrip.budget,
        description: editingTrip.description,
        rating: editingTrip.rating,
      });
    }
  }, [editingTrip]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", formData.title);
    data.append("destination", formData.destination);
    data.append("startDate", formData.startDate);
    data.append("endDate", formData.endDate);
    data.append("budget", formData.budget);
    data.append("description", formData.description);
    data.append("rating", formData.rating);

    if (image) {
      data.append("image", image);
    }

    if (editingTrip) {
      onUpdateTrip(data);
    } else {
      onAddTrip(data);
    }

    setFormData({
      title: "",
      destination: "",
      startDate: "",
      endDate: "",
      budget: "",
      description: "",
      rating: 1,
    });

    setImage(null);
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,.1)",
        marginBottom: "30px",
      }}
    >
      <h2>{editingTrip ? "Edit Trip" : "Add New Trip"}</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Trip Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="number"
          name="budget"
          placeholder="Budget"
          value={formData.budget}
          onChange={handleChange}
          required
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Trip Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          required
        />

        <br /><br />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <select
          name="rating"
          value={formData.rating}
          onChange={handleChange}
          required
        >
          <option value="1">⭐ 1</option>
          <option value="2">⭐⭐ 2</option>
          <option value="3">⭐⭐⭐ 3</option>
          <option value="4">⭐⭐⭐⭐ 4</option>
          <option value="5">⭐⭐⭐⭐⭐ 5</option>
        </select>

        <br /><br />

        <button
          type="submit"
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {editingTrip ? "Update Trip" : "Save Trip"}
        </button>

      </form>
    </div>
  );
}

export default TripForm;