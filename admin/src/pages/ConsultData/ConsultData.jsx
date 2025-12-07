import React, { useEffect, useState } from "react";
import axios from "axios";
import './ConsultData.css'; // optional, for styling table or page

const AdminVetConsult = () => {
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConsultations = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/vetconsult"); // backend API
        setConsultations(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch consultations");
      } finally {
        setLoading(false);
      }
    };
    fetchConsultations();
  }, []);

  return (
    <div className="admin-vet-container">
      <h1>Vet Consultations</h1>

      {loading && <p>Loading...</p>}
      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && consultations.length === 0 && (
        <p>No consultations booked yet.</p>
      )}

      {!loading && consultations.length > 0 && (
        <table className="consult-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Address</th>
              <th>Breed</th>
              <th>Health Issue</th>
              <th>Contact Number</th>
              <th>Preferred Day</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {consultations.map((consult) => (
              <tr key={consult._id}>
                <td>{consult.name}</td>
                <td>{consult.address}</td>
                <td>{consult.breed}</td>
                <td>{consult.healthIssue}</td>
                <td>{consult.contactNumber}</td>
                <td>{consult.preferredDay}</td>
                <td>{new Date(consult.date).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminVetConsult;
