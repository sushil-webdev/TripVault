import "../styles/TripForm.css";


import { useState, useEffect } from "react";

import { FaPlus } from "react-icons/fa";

import { FaCloudUploadAlt } from "react-icons/fa";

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

      {/* fisrt line of the page */}

     <div className="form-header">

  <div className="form-header-left">

    <div className="form-icon">
      ➕
    </div>

    <div>
       <h2>
      {editingTrip ? "Edit Trip" : "Add New Trip"}
    </h2>
      
      

      <p>
        Fill in the details of your journey
      </p>
    </div>

  </div>

</div>

      <form onSubmit={handleSubmit} className="trip-form">

        <div className="form-group">
          <label>Trip Title</label>

            <input
              type="text"
              name="title"
              placeholder="Enter Trip Title"
              value={formData.title}
              onChange={handleChange}
              required
                />
               </div>

              <div className="form-group">
                 <label>Destination</label>

                      <input
                       type="text"
                       name="destination"
                       placeholder="Enter Destination"
                       value={formData.destination}
                       onChange={handleChange}
                       required
                        />
                       </div>

                   <div className="form-row">

                     <div className="form-group">
                        <label>Start Date</label>

                         <input
                           type="date"
                           name="startDate"
                           value={formData.startDate}
                           onChange={handleChange}
                           required
                           />
                           </div>

                           <div className="form-group">
                             <label>End Date</label>

                              <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                                 />
                                </div>

                            </div>

                          <div className="form-group">
                             <label>Budget (₹)</label>

                                   <input
                                      type="number"
                                      name="budget"
                                      placeholder="Enter Budget"
                                      value={formData.budget}
                                      onChange={handleChange}
                                      required
                                       />
                                     </div>

                           <div className="form-group">
                             <label>Description</label>

                               <textarea
                                 name="description"
                                 placeholder="Write about your trip..."
                                 value={formData.description}
                                 onChange={handleChange}
                                 rows="5"
                                 required
                                 />
                                 </div>

                             <div className="form-group">

  <label>Trip Image</label>

  <label className="upload-box">

    <div className="upload-left">

      <div className="upload-icon">
        <FaCloudUploadAlt />
      </div>

      <div>

        <h4>
          {image ? image.name : "Choose an image"}
        </h4>

        <p>JPG, PNG or WEBP (Max 5MB)</p>

      </div>

    </div>

    <span className="upload-btn">
      Choose File
    </span>

    <input
      type="file"
      accept="image/*"
      onChange={(e)=>setImage(e.target.files[0])}
      hidden
    />

  </label>

</div>

                              <div className="form-group">
                                   <label>Trip Rating</label>

                                  <select
                                     name="rating"
                                     value={formData.rating}
                                     onChange={handleChange}
                                     required
                                      >
                                     <option value="1">⭐ 1 Star</option>
                                     <option value="2">⭐⭐ 2 Stars</option>
                                     <option value="3">⭐⭐⭐ 3 Stars</option>
                                     <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                                     <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                                     </select>
                                   </div>

       <button
  type="submit"
  className="submit-btn"
>   
          {editingTrip ? "Update Trip" : "Save Trip"}
        </button>

      </form>
    </div>
  );
}

export default TripForm;