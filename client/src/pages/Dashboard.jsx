import "../styles/dashboard.css";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import TripForm from "../components/TripForm";
import api from "../services/api";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import BudgetChart from "../components/BudgetChart";
import TripChart from "../components/TripChart";
 

function Dashboard() {
  const navigate = useNavigate();

  const [trips, setTrips] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");

  const [editingTrip, setEditingTrip] = useState(null);

  const [loading, setLoading] = useState(false);

const handleAddTrip = async (formData) => {
  try {
    const response = await api.post("/trips", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "multipart/form-data",
      },
    });

    await fetchTrips();
    setShowForm(false);

    toast.success("Trip Added Successfully");
  } catch (error) {
    console.log(error);
    toast.error("Failed to add trip");
  }
};

  const token = localStorage.getItem("token");
  const totalTrips = trips.length;

const totalBudget = trips.reduce(
  (sum, trip) => sum + Number(trip.budget || 0),
  0
);

const totalDestinations = new Set(
  trips.map((trip) => trip.destination)
).size;
  //console.log("Token:", token);
  const handleDeleteTrip = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this trip?"
  );

  

  if (!confirmDelete) return;

  try {
    await api.delete(`/trips/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    await fetchTrips();

    toast.success("Trip Deleted Successfully");
  } catch (error) {
    console.log(error);
  toast.error("Failed to delete trip");
  }
};

const handleFavorite = async (id) => {
  try {
    await api.patch(
      `/trips/favorite/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    await fetchTrips();
  } catch (error) {
    console.log(error);
    toast.error("Failed to update favorite");
  }
};

const handleEditTrip = (trip) => {
  setEditingTrip(trip);
  setShowForm(true);
};

const handleUpdateTrip = async (tripData) => {
  try {
    const response = await api.put(
      `/trips/${editingTrip._id}`,
      tripData,
      {
       headers: {
  Authorization: `Bearer ${token}`,
  "Content-Type": "multipart/form-data",
},
      }
    );

    await fetchTrips();

    setEditingTrip(null);
    setShowForm(false);

   toast.success("Trip Updated Successfully");
  } catch (error) {
    console.log(error);
   toast.error("Failed to update trip");
  }
};

  const fetchTrips = async () => {
    try {
      setLoading(true);
      const response = await api.get("/trips", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
       console.log(JSON.stringify(response.data, null, 2));
      
      console.log(response.data);
      
      console.log("API Response:", response.data);
setTrips([...response.data]);

     console.log("After Set:", response.data);

      setLoading(false);

    } catch (error) {
      console.log(error);
     toast.error("Failed to load trips");
     setLoading(false);
    }
  };
 

  useEffect(() => {
    if (!token) {
      navigate("/");
    } else {
      fetchTrips();
    }
  }, []);

  return (
    <>
      <Navbar />
            
            {loading && (
  <div
    style={{
      textAlign: "center",
      padding: "20px",
      fontSize: "20px",
      fontWeight: "bold",
      color: "#2563eb",
    }}
  >
    ⏳ Loading Trips...
  </div>
)}
      <div className="dashboard">

        <div className="hero">

         <div style={{ flex: 1 }}>
  <h1>🧳 My Trips</h1>
  <p>Manage all your travel plans in one place.</p>

  <input
    className="search"
    type="text"
    placeholder="🔍 Search by Title or Destination..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
     
  />
</div>

<button
  onClick={() => setShowForm(!showForm)}
   className="addBtn"
>
  {showForm ? "Close Form" : "+ Add Trip"}
</button>
        </div>

               {showForm && (
  <div className="modal-overlay">
    <div className="modal-content">

      <button
        className="close-btn"
        onClick={() => {
          setShowForm(false);
          setEditingTrip(null);
        }}
      >
        ✖
      </button>

      <TripForm
        onAddTrip={handleAddTrip}
        onUpdateTrip={handleUpdateTrip}
        editingTrip={editingTrip}
      />

    </div>
  </div>
)}

                    <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "30px",
  }}
>
  <div
    style={{
      background: "#2563eb",
      color: "#fff",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
    }}
  >
    <h3>Total Trips</h3>
    <h1>{totalTrips}</h1>
  </div>

  <div
    style={{
      background: "#16a34a",
      color: "#fff",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
    }}
  >
    <h3>Total Budget</h3>
    <h1>₹ {totalBudget.toLocaleString("en-IN")}</h1>
  </div>

  <div
    style={{
      background: "#f59e0b",
      color: "#fff",
      padding: "20px",
      borderRadius: "15px",
      textAlign: "center",
    }}
  >
    <h3>Destinations</h3>
    <h1>{totalDestinations}</h1>
  </div>
</div>
<BudgetChart trips={trips} />


<TripChart trips={trips} />

        {trips.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px",
              background: "#f8fafc",
              borderRadius: "12px",
            }}
          >
            <h2>No Trips Found ✈️</h2>
            <p>Create your first trip by clicking the Add Trip button.</p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
              gap: "20px",
            }}
          >
            {trips
                .filter((trip) => {
    return (
      trip.title.toLowerCase().includes(search.toLowerCase()) ||
      trip.destination.toLowerCase().includes(search.toLowerCase())
    );
  })
  .map((trip) => (
    
       <div
  key={trip._id}
  className="trip-card"
>

   
    
                <h2>{trip.title}</h2>

                {trip.image && (
  <img
    src={trip.image}
    alt={trip.title}
    className="trip-image"
    style={{
      width: "100%",
      height: "220px",
      objectFit: "cover",
      borderRadius: "10px",
      marginBottom: "15px",
    }}
  />
)}

                <p>
                  <strong>📍 Destination:</strong> {trip.destination}
                </p>

                <p>
                  <strong>💰 Budget:</strong> ₹{trip.budget}
                </p>

                <p>
                  <strong>📅 Start:</strong>{" "}
                  {new Date(trip.startDate).toLocaleDateString()}
                </p>

                <p>
                  <strong>🏁 End:</strong>{" "}
                  {new Date(trip.endDate).toLocaleDateString()}
                </p>

               <p>
                 <strong>📝 Description:</strong> {trip.description}
               </p>

               <p>
                 
  <strong>⭐ Rating:</strong>{" "}
  {"⭐".repeat(Number(trip.rating))}
</p>
                

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "20px",
                  }}
                >

                 <button
  onClick={() => handleFavorite(trip._id)}
  style={{
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "28px",
  }}
>
  {trip.favorite ? (
    <FaHeart color="red" />
  ) : (
    <FaRegHeart color="white" />
  )}
</button>

                  <button
  onClick={() => navigate(`/trip/${trip._id}`)}
  style={{
    flex: 1,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  View
</button>

                  <button
                  onClick={() => handleEditTrip(trip)}
                    style={{
                      flex: 1,
                      background: "#f59e0b",
                      color: "#fff",
                      border: "none",
                      padding: "10px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>

                  <button
                  onClick={() => handleDeleteTrip(trip._id)}
                    style={{
                      flex: 1,
                      background: "#ef4444",
                      color: "#fff",
                      border: "none",
                      padding: "10px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;