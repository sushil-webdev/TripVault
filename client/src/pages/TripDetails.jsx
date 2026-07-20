import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const response = await api.get(`/trips/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setTrip(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTrip();
  }, []);

  if (!trip) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <button
        onClick={() => navigate("/dashboard")}
        style={{
          padding: "10px 18px",
          marginBottom: "20px",
          border: "none",
          borderRadius: "8px",
          background: "#2563eb",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      <div
        style={{
          background: "#fff",
          borderRadius: "15px",
          padding: "25px",
          boxShadow: "0 5px 15px rgba(0,0,0,.1)",
        }}
      >
        {trip.image && (
          <img
            src={trip.image}
            alt={trip.title}
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          />
        )}

        <h1>{trip.title}</h1>

        <p><strong>📍 Destination:</strong> {trip.destination}</p>

        <p><strong>💰 Budget:</strong> ₹{trip.budget}</p>

        <p>
          <strong>📅 Start:</strong>{" "}
          {new Date(trip.startDate).toLocaleDateString()}
        </p>

        <p>
          <strong>🏁 End:</strong>{" "}
          {new Date(trip.endDate).toLocaleDateString()}
        </p>

        <p>
          <strong>⭐ Rating:</strong>{" "}
          {"⭐".repeat(Number(trip.rating))}
        </p>

        <p>
          <strong>📝 Description:</strong>
        </p>

        <p>{trip.description}</p>
      </div>
    </div>
  );
}

export default TripDetails;