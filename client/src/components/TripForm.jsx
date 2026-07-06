import { useState, useEffect } from "react";

function TripForm({
  onAddTrip,
  onUpdateTrip,
  editingTrip,
}) {
  const [formData, setFormData] = useState({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    notes: "",
  });

  useEffect(() => {
  if (editingTrip) {
    setFormData({
      title: editingTrip.title,
      destination: editingTrip.destination,
      startDate: editingTrip.startDate.split("T")[0],
      endDate: editingTrip.endDate.split("T")[0],
      budget: editingTrip.budget,
      notes: editingTrip.notes,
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

  if (editingTrip) {
    onUpdateTrip(formData);
  } else {
    onAddTrip(formData);
  }

  setFormData({
    title: "",
    destination: "",
    startDate: "",
    endDate: "",
    budget: "",
    notes: "",
  });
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
      <h2>Add New Trip</h2>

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
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
          rows="4"
        />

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
          Save Trip
        </button>

      </form>
    </div>
  );
}

export default TripForm;