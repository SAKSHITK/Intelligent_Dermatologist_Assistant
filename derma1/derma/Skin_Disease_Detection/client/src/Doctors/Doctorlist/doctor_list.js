import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const DoctorList = () => {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        // ✅ Corrected backend route — change if needed
        const response = await axios.get("http://localhost:2463/doctors");
        setDoctors(response.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };

    fetchDoctors();
  }, []);

  const handleChat = (doctorId) => {
    navigate(`/chat/${doctorId}`);
  };

  const handleAppointment = (doctorId) => {
    navigate(`/appointment/${doctorId}`);
  };

  // Inline styles
  const styles = {
    container: {
      padding: "40px",
      background: "linear-gradient(to right, #c2f0ec, #e0f7f6)",
      minHeight: "100vh",
      textAlign: "center",
    },
    title: {
      fontSize: "2rem",
      color: "#00695c",
      marginBottom: "30px",
      fontWeight: "bold",
    },
    grid: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "25px",
    },
    card: {
      background: "#d5f5f3",
      borderRadius: "15px",
      width: "270px",
      padding: "20px",
      boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
      transition: "transform 0.2s ease",
      cursor: "pointer",
    },
    avatar: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      marginBottom: "15px",
      objectFit: "cover",
    },
    name: {
      fontSize: "1.3rem",
      fontWeight: "bold",
      color: "#004d40",
      marginBottom: "8px",
    },
    info: {
      color: "#333",
      fontSize: "0.95rem",
      margin: "5px 0",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "space-around",
      marginTop: "15px",
    },
    button: {
      padding: "8px 14px",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      backgroundColor: "#00897b",
      color: "white",
      transition: "background-color 0.2s ease",
    },
    noDoctor: {
      color: "#555",
      fontSize: "1.2rem",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Available Doctors</h2>

      <div style={styles.grid}>
        {doctors && doctors.length > 0 ? (
          doctors.map((doctor) => (
            <div
              key={doctor._id}
              style={styles.card}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <img
                src={
                  doctor.image ||
                  "https://cdn-icons-png.flaticon.com/512/847/847969.png"
                }
                alt={doctor.name}
                style={styles.avatar}
              />
              <h3 style={styles.name}>{doctor.name}</h3>
              <p style={styles.info}>
                <strong>Email:</strong> {doctor.email || "-"}
              </p>
              <p style={styles.info}>
                <strong>Specialization:</strong> {doctor.specialization || "-"}
              </p>
              <p style={styles.info}>
                <strong>Clinic:</strong> {doctor.clinic || "-"}
              </p>
              <p style={styles.info}>
                <strong>Location:</strong> {doctor.location || "-"}
              </p>
              <p style={styles.info}>
                <strong>Experience:</strong> {doctor.experience ? `${doctor.experience} yrs` : "-"}
              </p>
              <p style={styles.info}>
                <strong>Rating:</strong> {doctor.rating || "⭐ ⭐ ⭐ ⭐"}
              </p>

              <div style={styles.buttonGroup}>
                <button
                  style={styles.button}
                  onClick={() => handleChat(doctor._id)}
                >
                  Chat
                </button>
                <button
                  style={styles.button}
                  onClick={() => handleAppointment(doctor._id)}
                >
                  Appointment
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={styles.noDoctor}>No doctors found.</p>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
