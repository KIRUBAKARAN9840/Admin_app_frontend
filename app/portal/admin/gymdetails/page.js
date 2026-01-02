"use client";
import React, { useState, useCallback, useMemo } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaUserCheck,
  FaUserTimes,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
  FaExclamationTriangle,
  FaChevronLeft,
  FaChevronRight,
  FaDumbbell,
  FaHeart,
  FaRunning,
  FaSwimmer,
  FaBicycle,
  FaUsers,
  FaStar,
} from "react-icons/fa";

const GymDetails = () => {
  // Dummy gym data
  const gymData = {
    id: 1,
    gymName: "Fitness First Premium",
    area: "Koramangala",
    city: "Bangalore",
    state: "Karnataka",
    pincode: "560034",
    contactNumber: "+91 9876543210",
    isAssigned: true,
    bdmName: "Rajesh Kumar",
    bdeName: "Priya Sharma",
    assignedDate: "2024-01-15",
    status: "converted",
    images: [
      "https://picsum.photos/800/500?random=1",
      "https://picsum.photos/800/500?random=2",
      "https://picsum.photos/800/500?random=3",
      "https://picsum.photos/800/500?random=4",
      "https://picsum.photos/800/500?random=5",
    ],
    plans: [
      {
        name: "Basic Plan",
        duration: "1 Month",
        price: "₹2,500",
        features: ["Gym Access", "Locker Facility", "Basic Equipment"],
      },
      {
        name: "Premium Plan",
        duration: "3 Months",
        price: "₹6,500",
        features: [
          "Gym Access",
          "Locker Facility",
          "All Equipment",
          "Group Classes",
        ],
      },
      {
        name: "Elite Plan",
        duration: "6 Months",
        price: "₹11,500",
        features: [
          "Gym Access",
          "Locker Facility",
          "All Equipment",
          "Group Classes",
          "Personal Training",
          "Nutrition Consultation",
        ],
      },
      {
        name: "Annual Plan",
        duration: "12 Months",
        price: "₹20,000",
        features: [
          "Gym Access",
          "Locker Facility",
          "All Equipment",
          "Group Classes",
          "Personal Training",
          "Nutrition Consultation",
          "Diet Chart",
          "Progress Tracking",
        ],
      },
    ],
    services: [
      { name: "Cardio Training", icon: <FaHeart />, available: true },
      { name: "Weight Training", icon: <FaDumbbell />, available: true },
      { name: "Zumba Classes", icon: <FaUsers />, available: true },
      { name: "Yoga Sessions", icon: <FaRunning />, available: true },
      { name: "Swimming", icon: <FaSwimmer />, available: false },
      { name: "Cycling", icon: <FaBicycle />, available: true },
      { name: "Personal Training", icon: <FaStar />, available: true },
      { name: "Group Fitness", icon: <FaUsers />, available: true },
    ],
    description:
      "A premium fitness center located in the heart of Koramangala, offering state-of-the-art equipment and professional training services. Our facility spans 8000 sq ft with modern amenities and experienced trainers.",
    amenities: [
      "AC Environment",
      "Separate Changing Rooms",
      "Parking Available",
      "Water Purifier",
      "Music System",
      "CCTV Security",
    ],
    timings: "5:00 AM - 11:00 PM (All Days)",
    createdDate: "2024-01-10",
  };

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === gymData.images.length - 1 ? 0 : prev + 1
    );
  }, [gymData.images.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? gymData.images.length - 1 : prev - 1
    );
  }, [gymData.images.length]);

  const goToImage = useCallback((index) => {
    setCurrentImageIndex(index);
  }, []);

  const getStatusIcon = useCallback((status) => {
    switch (status) {
      case "converted":
        return <FaCheckCircle />;
      case "rejected":
        return <FaTimesCircle />;
      case "followup":
        return <FaClock />;
      case "pending":
        return <FaExclamationTriangle />;
      default:
        return null;
    }
  }, []);

  const formatDate = useCallback((dateString) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }, []);

  const currentImage = useMemo(
    () => gymData.images[currentImageIndex],
    [gymData.images, currentImageIndex]
  );

  return (
    <div
      style={{
        backgroundColor: "#121717",
        color: "#ffffff",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <div className="container-fluid">
        <div className="row">
          {/* Left Column - Gym Information */}
          <div className="col-lg-8 col-md-12">
            {/* Basic Information */}
            <div
              className="card mb-4"
              style={{ backgroundColor: "#1a1f1f", border: "1px solid #333" }}
            >
              <div className="card-body">
                <h3 style={{ color: "#FF5757", marginBottom: "20px" }}>
                  {gymData.gymName}
                </h3>

                <div className="row">
                  <div className="col-md-6">
                    <div style={{ marginBottom: "15px" }}>
                      <FaMapMarkerAlt
                        style={{ marginRight: "8px", color: "#FF5757" }}
                      />
                      <strong>Location:</strong>
                      <div style={{ marginLeft: "20px", marginTop: "5px" }}>
                        {gymData.area}, {gymData.city}
                        <br />
                        {gymData.state} - {gymData.pincode}
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    {gymData.contactNumber && (
                      <div style={{ marginBottom: "15px" }}>
                        <FaPhone
                          style={{ marginRight: "8px", color: "#FF5757" }}
                        />
                        <strong>Contact:</strong> {gymData.contactNumber}
                      </div>
                    )}

                    <div style={{ marginBottom: "15px" }}>
                      <FaClock
                        style={{ marginRight: "8px", color: "#FF5757" }}
                      />
                      <strong>Timings:</strong> {gymData.timings}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Assignment Details */}
            <div
              className="card mb-4"
              style={{ backgroundColor: "#1a1f1f", border: "1px solid #333" }}
            >
              <div className="card-body">
                <h4 style={{ color: "#FF5757", marginBottom: "20px" }}>
                  Assignment Details
                </h4>

                <div className="row">
                  <div className="col-md-3">
                    <strong>Status:</strong>
                    <div style={{ marginTop: "5px" }}>
                      <span
                        className={`status-badge ${
                          gymData.isAssigned ? "active" : "inactive"
                        }`}
                      >
                        {gymData.isAssigned ? <FaUserCheck /> : <FaUserTimes />}
                        {gymData.isAssigned ? "Assigned" : "Not Assigned"}
                      </span>
                    </div>
                  </div>

                  {gymData.isAssigned && (
                    <>
                      <div className="col-md-3">
                        <strong>BDM:</strong>
                        <div style={{ marginTop: "5px" }}>
                          {gymData.bdmName}
                        </div>
                      </div>

                      <div className="col-md-3">
                        <strong>BDE:</strong>
                        <div style={{ marginTop: "5px" }}>
                          {gymData.bdeName}
                        </div>
                      </div>

                      <div className="col-md-3">
                        <strong>Assigned Date:</strong>
                        <div style={{ marginTop: "5px" }}>
                          <FaCalendarAlt
                            style={{ marginRight: "5px", color: "#FF5757" }}
                          />
                          {formatDate(gymData.assignedDate)}
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {gymData.isAssigned && gymData.status && (
                  <div className="row mt-3">
                    <div className="col-md-3">
                      <strong>Current Status:</strong>
                      <div style={{ marginTop: "5px" }}>
                        <span className={`status-badge ${gymData.status}`}>
                          {getStatusIcon(gymData.status)}
                          {gymData.status.charAt(0).toUpperCase() +
                            gymData.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Services Offered */}
            <div
              className="card mb-4"
              style={{ backgroundColor: "#1a1f1f", border: "1px solid #333" }}
            >
              <div className="card-body">
                <h4 style={{ color: "#FF5757", marginBottom: "20px" }}>
                  Services Offered
                </h4>

                <div className="row">
                  {gymData.services.map((service, index) => (
                    <div
                      key={index}
                      className="col-lg-3 col-md-4 col-sm-6 mb-3"
                    >
                      <div
                        style={{
                          padding: "15px",
                          backgroundColor: service.available
                            ? "rgba(34, 197, 94, 0.1)"
                            : "rgba(239, 68, 68, 0.1)",
                          border: `1px solid ${
                            service.available ? "#22c55e" : "#ef4444"
                          }`,
                          borderRadius: "8px",
                          textAlign: "center",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "24px",
                            color: service.available ? "#22c55e" : "#ef4444",
                            marginBottom: "8px",
                          }}
                        >
                          {service.icon}
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: service.available ? "#22c55e" : "#ef4444",
                          }}
                        >
                          {service.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Amenities */}
            <div
              className="card mb-4"
              style={{ backgroundColor: "#1a1f1f", border: "1px solid #333" }}
            >
              <div className="card-body">
                <h4 style={{ color: "#FF5757", marginBottom: "20px" }}>
                  Amenities
                </h4>

                <div className="row">
                  {gymData.amenities.map((amenity, index) => (
                    <div key={index} className="col-lg-4 col-md-6 mb-2">
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <FaCheckCircle
                          style={{ color: "#22c55e", marginRight: "8px" }}
                        />
                        {amenity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="row mb-4">
              <div className="col-12">
                <div
                  style={{
                    position: "relative",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={currentImage}
                    alt={`Gym image ${currentImageIndex + 1}`}
                    style={{
                      width: "100%",
                      height: "400px",
                      objectFit: "cover",
                      display: "block",
                    }}
                    loading="lazy"
                  />

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    style={{
                      position: "absolute",
                      left: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      backgroundColor: "rgba(0,0,0,0.7)",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "50%",
                      width: "45px",
                      height: "45px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "rgba(0,0,0,0.9)")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "rgba(0,0,0,0.7)")
                    }
                  >
                    <FaChevronLeft />
                  </button>

                  <button
                    onClick={nextImage}
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      backgroundColor: "rgba(0,0,0,0.7)",
                      color: "#ffffff",
                      border: "none",
                      borderRadius: "50%",
                      width: "45px",
                      height: "45px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      transition: "background-color 0.3s ease",
                    }}
                    onMouseOver={(e) =>
                      (e.target.style.backgroundColor = "rgba(0,0,0,0.9)")
                    }
                    onMouseOut={(e) =>
                      (e.target.style.backgroundColor = "rgba(0,0,0,0.7)")
                    }
                  >
                    <FaChevronRight />
                  </button>

                  {/* Image Indicators */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                      display: "flex",
                      gap: "10px",
                    }}
                  >
                    {gymData.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToImage(index)}
                        style={{
                          width: "12px",
                          height: "12px",
                          borderRadius: "50%",
                          border: "none",
                          backgroundColor:
                            index === currentImageIndex
                              ? "#FF5757"
                              : "rgba(255,255,255,0.6)",
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                          transform:
                            index === currentImageIndex
                              ? "scale(1.2)"
                              : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Plans */}
          <div className="col-lg-4 col-md-12">
            <div
              className="card"
              style={{ backgroundColor: "#1a1f1f", border: "1px solid #333" }}
            >
              <div className="card-body">
                <h4 style={{ color: "#FF5757", marginBottom: "20px" }}>
                  Membership Plans
                </h4>

                {gymData.plans.map((plan, index) => (
                  <div
                    key={index}
                    className="mb-3"
                    style={{
                      padding: "20px",
                      backgroundColor: "#121717",
                      border: "1px solid #333",
                      borderRadius: "8px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <h5 style={{ color: "#FF5757", margin: 0 }}>
                        {plan.name}
                      </h5>
                      <span
                        style={{
                          fontSize: "18px",
                          fontWeight: "bold",
                          color: "#22c55e",
                        }}
                      >
                        {plan.price}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: "14px",
                        color: "#cccccc",
                        marginBottom: "15px",
                      }}
                    >
                      Duration: {plan.duration}
                    </div>

                    {/* <div>
                      <strong style={{ fontSize: "14px" }}>Features:</strong>
                      <ul
                        style={{
                          marginTop: "8px",
                          paddingLeft: "20px",
                          margin: 0,
                        }}
                      >
                        {plan.features.map((feature, fIndex) => (
                          <li
                            key={fIndex}
                            style={{
                              fontSize: "13px",
                              color: "#cccccc",
                              marginBottom: "3px",
                            }}
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div> */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 500;
          text-transform: capitalize;
        }

        .status-badge.active {
          background-color: rgba(34, 197, 94, 0.2);
          color: #22c55e;
        }

        .status-badge.inactive {
          background-color: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .status-badge.converted {
          background-color: rgba(34, 197, 94, 0.2);
          color: #22c55e;
        }

        .status-badge.rejected {
          background-color: rgba(239, 68, 68, 0.2);
          color: #ef4444;
        }

        .status-badge.followup {
          background-color: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
        }

        .status-badge.pending {
          background-color: rgba(168, 85, 247, 0.2);
          color: #a855f7;
        }

        .card {
          border-radius: 8px;
        }

        .card-body {
          color: #ffffff;
        }
      `}</style>
    </div>
  );
};

export default GymDetails;
