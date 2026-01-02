"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";
import axiosInstance from "@/lib/axios";

const GymDetails = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const gymId = searchParams.get("id");

  const [loading, setLoading] = useState(true);
  const [sessionPlans, setSessionPlans] = useState([]);
  const [gymName, setGymName] = useState("");

  // Add spinner animation
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Fetch session plans from backend
  useEffect(() => {
    const fetchSessionPlans = async () => {
      if (!gymId) {
        setLoading(false);
        return;
      }

      try {
        const response = await axiosInstance.get(`/admin/gym-stats/${gymId}/session-plans`);
        if (response.data.success) {
          setSessionPlans(response.data.data.session_plans);
          setGymName(response.data.data.gym_name);
        }
      } catch (error) {
        console.error("Error fetching session plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSessionPlans();
  }, [gymId]);

  return (
    <div className="users-container" style={{ position: "relative" }}>
      {/* Loading Overlay */}
      {loading && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(26, 26, 26, 0.8)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            backdropFilter: "blur(2px)",
          }}
        >
          <div style={{ textAlign: "center", color: "#FF5757" }}>
            <div
              style={{
                width: "50px",
                height: "50px",
                border: "4px solid #3a3a3a",
                borderTop: "4px solid #FF5757",
                borderRadius: "50%",
                animation: "spin 1s linear infinite",
                margin: "0 auto 1rem",
              }}
            />
            <p style={{ fontSize: "14px", color: "#ccc" }}>
              Loading session plans...
            </p>
          </div>
        </div>
      )}

      {/* Header with Back Button */}
      <div className="users-header">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <button
            onClick={() => router.back()}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            <FaArrowLeft style={{ color: "#FF5757" }} />
          </button>
          <h2 className="users-title">
            {gymName ? `${gymName} - ` : ""}<span style={{ color: "#FF5757" }}>Session Plans</span>
          </h2>
        </div>
      </div>

      {/* Session Plans Content */}
      <div className="table-container">
        <div
          className="card"
          style={{ backgroundColor: "#1a1f1f", border: "1px solid #333", minHeight: "400px" }}
        >
          <div className="card-body">
            {!loading && sessionPlans.length > 0 ? (
              <div className="row">
                {sessionPlans.map((plan, index) => (
                  <div key={plan.setting_id || index} className="col-lg-4 col-md-6 mb-4">
                    <div
                      style={{
                        padding: "20px",
                        backgroundColor: plan.is_enabled ? "#121717" : "#1a1a1a",
                        border: `1px solid ${plan.is_enabled ? "#333" : "#2a2a2a"}`,
                        borderRadius: "8px",
                        opacity: plan.is_enabled ? 1 : 0.6,
                        height: "100%",
                      }}
                    >
                      <div style={{ marginBottom: "15px" }}>
                        <h5 style={{ color: "#FF5757", margin: 0, marginBottom: "10px" }}>
                          {plan.session_name}
                        </h5>
                        {plan.session_description && (
                          <p
                            style={{
                              fontSize: "13px",
                              color: "#999",
                              margin: 0,
                              marginBottom: "10px",
                            }}
                          >
                            {plan.session_description}
                          </p>
                        )}
                      </div>

                      <div style={{ marginBottom: "15px" }}>
                        {plan.capacity && (
                          <div
                            style={{
                              fontSize: "13px",
                              color: "#cccccc",
                              marginBottom: "5px",
                            }}
                          >
                            👥 Capacity: {plan.capacity}
                          </div>
                        )}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          marginBottom: "10px",
                          paddingTop: "10px",
                          borderTop: "1px solid #333",
                        }}
                      >
                        <div>
                          {plan.final_price ? (
                            <>
                              <div
                                style={{
                                  fontSize: "20px",
                                  fontWeight: "bold",
                                  color: "#22c55e",
                                }}
                              >
                                ₹{plan.final_price}
                              </div>
                              {plan.base_price && plan.base_price !== plan.final_price && (
                                <>
                                  <div
                                    style={{
                                      fontSize: "13px",
                                      color: "#999",
                                      textDecoration: "line-through",
                                    }}
                                  >
                                    ₹{plan.base_price}
                                  </div>
                                  {plan.discount_percent && plan.discount_percent > 0 && (
                                    <div
                                      style={{
                                        fontSize: "12px",
                                        color: "#FF5757",
                                      }}
                                    >
                                      {plan.discount_percent}% OFF
                                    </div>
                                  )}
                                </>
                              )}
                            </>
                          ) : plan.base_price ? (
                            <div
                              style={{
                                fontSize: "20px",
                                fontWeight: "bold",
                                color: "#22c55e",
                              }}
                            >
                              ₹{plan.base_price}
                            </div>
                          ) : (
                            <div
                              style={{
                                fontSize: "14px",
                                color: "#999",
                              }}
                            >
                              Price not set
                            </div>
                          )}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            padding: "4px 10px",
                            borderRadius: "4px",
                            backgroundColor: plan.is_enabled ? "rgba(34, 197, 94, 0.2)" : "rgba(239, 68, 68, 0.2)",
                            color: plan.is_enabled ? "#22c55e" : "#ef4444",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {plan.is_enabled ? "✓ Active" : "✗ Inactive"}
                        </div>
                      </div>

                      {plan.trainer_id && (
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#999",
                            borderTop: "1px solid #333",
                            paddingTop: "8px",
                            marginTop: "8px",
                          }}
                        >
                          Trainer ID: {plan.trainer_id}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : !loading && (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  color: "#999",
                }}
              >
                <div
                  style={{
                    fontSize: "48px",
                    marginBottom: "15px",
                    opacity: 0.5,
                  }}
                >
                  📋
                </div>
                <p style={{ margin: 0, fontSize: "16px" }}>
                  No session plans configured for this gym.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GymDetails;
