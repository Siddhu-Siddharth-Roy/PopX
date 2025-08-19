import React from "react";
import { FaCamera } from "react-icons/fa"; // For the camera icon, install with: npm install react-icons

const Dashboard = () => {
  return (
    <div className="container mt-5" style={{ maxWidth: "500px", fontFamily: '"adobe-clean", sans-serif' }}>
      <div className="border rounded bg-white">
        <h3 className="p-4 mb-0 fw-semibold">Account Settings</h3>
        <div className="border-top border-bottom bg-light p-4 d-flex">
          <div style={{ position: "relative" }}>
            <img
              src="https://randomuser.me/api/portraits/women/81.jpg"
              alt="Profile"
              className="rounded-circle"
              style={{ width: "80px", height: "80px", objectFit: "cover" }}
            />
            <span
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#6C25FF",
                borderRadius: "50%",
                width: "28px",
                height: "28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "3px solid #fff",
                cursor: "pointer"
              }}
            >
              <FaCamera color="#fff" />
            </span>
          </div>
          <div className="ms-4 align-self-center">
            <h5 className="fw-bold mb-1 mt-2">Marry Doe</h5>
            <div className="text-muted" style={{ fontSize: "1rem" }}>
              Marry@Gmail.Com
            </div>
          </div>
        </div>
        <div className="py-4 px-4 border-bottom">
          <p className="mb-0" style={{ fontWeight: 400 }}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
          </p>
        </div>
        <div style={{ minHeight: "160px" }} />
      </div>
    </div>
  );
};

export default Dashboard;
