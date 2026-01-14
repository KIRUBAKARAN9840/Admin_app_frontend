"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/axios";

export default function RevenueAnalytics() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [gyms, setGyms] = useState([]);

  // Filter states
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [source, setSource] = useState("all");
  const [gymId, setGymId] = useState("");

  useEffect(() => {
    // Set default date range (last 30 days to today)
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    setEndDate(today.toISOString().split('T')[0]);
    setStartDate(thirtyDaysAgo.toISOString().split('T')[0]);

    // Fetch gyms list
    fetchGyms();
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      fetchRevenueAnalytics();
    }
  }, [startDate, endDate, source, gymId]);

  const fetchGyms = async () => {
    try {
      const response = await axiosInstance.get("/admin/dashboard/overview");
      if (response.data.success && response.data.data.business) {
        // You might want to add a gyms list endpoint, for now using gym breakdown
        setGyms(response.data.data.business.gyms || []);
      }
    } catch (err) {
      console.error("[REVENUE_ANALYTICS] Error fetching gyms:", err);
    }
  };

  const fetchRevenueAnalytics = async () => {
    try {
      setLoading(true);
      const params = {
        start_date: startDate,
        end_date: endDate,
      };
      if (source !== "all") {
        params.source = source;
      }
      if (gymId) {
        params.gym_id = gymId;
      }

      const response = await axiosInstance.get("/admin/dashboard/revenue-analytics", {
        params,
      });

      if (response.data.success) {
        setAnalyticsData(response.data.data);
      } else {
        throw new Error(response.data.message || "Failed to fetch revenue analytics");
      }
    } catch (err) {
      console.error("[REVENUE_ANALYTICS] Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const handleBack = () => {
    router.push("/portal/admin/home");
  };

  const sourceLabels = {
    daily_pass: "Daily Pass",
    sessions: "Sessions",
    fittbot_subscription: "Fittbot Subscription",
    gym_membership: "Gym Membership"
  };

  const sourceColors = {
    daily_pass: "#ffffffff",
    sessions: "#4CAF50",
    fittbot_subscription: "#9C27B0",
    gym_membership: "#2196F3"
  };

  return (
    <div style={{ padding: "20px", backgroundColor: "#0f0f0f", minHeight: "100vh", color: "#ffffff" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "30px" }}>
        <button
          onClick={handleBack}
          style={{
            background: "transparent",
            border: "1px solid #FF5757",
            color: "#FF5757",
            padding: "8px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            marginRight: "20px",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = "rgba(255, 87, 87, 0.1)"}
          onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
        >
          ← Back to Dashboard
        </button>
        <h1 style={{ fontSize: "28px", fontWeight: "600", margin: 0 }}>Total Revenue Analytics</h1>
      </div>

      {/* Filters */}
      <div style={{
        backgroundColor: "#1a1a1a",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "24px",
        border: "1px solid #2a2a2a"
      }}>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "#aaa" }}>
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#2a2a2a",
                border: "1px solid #3a3a3a",
                borderRadius: "6px",
                color: "#ffffff",
                fontSize: "14px",
              }}
            />
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "#aaa" }}>
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#2a2a2a",
                border: "1px solid #3a3a3a",
                borderRadius: "6px",
                color: "#ffffff",
                fontSize: "14px",
              }}
            />
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "#aaa" }}>
              Source
            </label>
            <select
              value={source}
              onChange={(e) => setSource(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#2a2a2a",
                border: "1px solid #3a3a3a",
                borderRadius: "6px",
                color: "#ffffff",
                fontSize: "14px",
              }}
            >
              <option value="all">All Sources</option>
              <option value="daily_pass">Daily Pass</option>
              <option value="sessions">Sessions</option>
              <option value="fittbot_subscription">Fittbot Subscription</option>
              <option value="gym_membership">Gym Membership</option>
            </select>
          </div>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "14px", color: "#aaa" }}>
              Gym
            </label>
            <select
              value={gymId}
              onChange={(e) => setGymId(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#2a2a2a",
                border: "1px solid #3a3a3a",
                borderRadius: "6px",
                color: "#ffffff",
                fontSize: "14px",
              }}
            >
              <option value="">All Gyms</option>
              {analyticsData?.gymBreakdown?.map((gym) => (
                <option key={gym.gym_id} value={gym.gym_id.toString()}>
                  {gym.gym_name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "400px" }}>
          <div style={{
            width: "40px",
            height: "40px",
            border: "3px solid #3a3a3a",
            borderTop: "3px solid #FF5757",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
          }} />
        </div>
      ) : analyticsData ? (
        <div>
          {/* Total Revenue Card */}
          <div style={{
            backgroundColor: "#1a1a1a",
            padding: "30px",
            borderRadius: "12px",
            marginBottom: "24px",
            border: "1px solid #2a2a2a",
            textAlign: "center",
          }}>
            <p style={{ fontSize: "14px", color: "#aaa", marginBottom: "10px", margin: 0 }}>
              Total Revenue
            </p>
            <h2 style={{
              fontSize: "48px",
              fontWeight: "700",
              margin: "10px 0",
              color: "#ffffffff"
            }}>
              {formatCurrency(analyticsData.totalRevenue)}
            </h2>
            <p style={{ fontSize: "13px", color: "#666", marginTop: "10px", margin: 0 }}>
              {formatDate(analyticsData.filters.startDate)} - {formatDate(analyticsData.filters.endDate)}
              {analyticsData.filters.source !== "all" && ` • ${sourceLabels[analyticsData.filters.source] || analyticsData.filters.source}`}
              {analyticsData.filters.gymId !== "all" && ` • Gym ${analyticsData.filters.gymId}`}
            </p>
          </div>

          {/* Source-wise Breakdown */}
          <div style={{
            backgroundColor: "#1a1a1a",
            padding: "24px",
            borderRadius: "12px",
            marginBottom: "24px",
            border: "1px solid #2a2a2a"
          }}>
            <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "20px" }}>
              Revenue by Source
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
              {Object.entries(analyticsData.sourceSplitRupees).map(([key, value]) => (
                <div key={key} style={{
                  backgroundColor: "#2a2a2a",
                  padding: "20px",
                  borderRadius: "8px",
                  border: `1px solid ${sourceColors[key] || "#888"}`
                }}>
                  <div style={{ fontSize: "14px", color: "#aaa", marginBottom: "8px" }}>
                    {sourceLabels[key] || key}
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: "700", color: sourceColors[key] || "#888" }}>
                    {formatCurrency(value)}
                  </div>
                  <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>
                    {((value / analyticsData.totalRevenue) * 100).toFixed(1)}% of total
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Charts Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(500px, 1fr))", gap: "24px", marginBottom: "24px" }}>
            {/* Revenue Over Time Chart */}
            <div style={{
              backgroundColor: "#1a1a1a",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #2a2a2a"
            }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "20px" }}>
                Revenue Over Time
              </h3>
              {analyticsData.revenueOverTime && analyticsData.revenueOverTime.length > 0 ? (
                <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {analyticsData.revenueOverTime.map((item, index) => {
                      const maxRevenue = Math.max(...analyticsData.revenueOverTime.map(d => d.revenue));
                      const barWidth = (item.revenue / maxRevenue) * 100;

                      return (
                        <div key={index} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ minWidth: "100px", fontSize: "12px", color: "#888" }}>
                            {formatDate(item.date)}
                          </div>
                          <div style={{ flex: 1, backgroundColor: "#2a2a2a", borderRadius: "4px", height: "24px", overflow: "hidden" }}>
                            <div
                              style={{
                                width: `${barWidth}%`,
                                height: "100%",
                                backgroundColor: "#FF5757",
                                transition: "width 0.3s ease"
                              }}
                            />
                          </div>
                          <div style={{ minWidth: "80px", textAlign: "right", fontSize: "13px", fontWeight: "500" }}>
                            {formatCurrency(item.revenue)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p style={{ color: "#888", textAlign: "center", padding: "40px" }}>No data available</p>
              )}
            </div>

            {/* Source-wise Split Chart */}
            <div style={{
              backgroundColor: "#1a1a1a",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #2a2a2a"
            }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "20px" }}>
                Source Distribution
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {Object.entries(analyticsData.sourceSplitRupees).map(([key, value]) => {
                  const percentage = (value / analyticsData.totalRevenue) * 100;

                  return (
                    <div key={key}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                        <span style={{ fontSize: "14px", color: "#aaa" }}>
                          {sourceLabels[key] || key}
                        </span>
                        <span style={{ fontSize: "16px", fontWeight: "600" }}>
                          {formatCurrency(value)}
                        </span>
                      </div>
                      <div style={{ backgroundColor: "#2a2a2a", borderRadius: "4px", height: "12px", overflow: "hidden" }}>
                        <div
                          style={{
                            width: `${percentage}%`,
                            height: "100%",
                            backgroundColor: sourceColors[key] || "#888"
                          }}
                        />
                      </div>
                      <div style={{ fontSize: "12px", color: "#888", marginTop: "4px" }}>
                        {percentage.toFixed(1)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Gym-wise Breakdown */}
          {analyticsData.gymBreakdown && analyticsData.gymBreakdown.length > 0 && (
            <div style={{
              backgroundColor: "#1a1a1a",
              padding: "24px",
              borderRadius: "12px",
              border: "1px solid #2a2a2a"
            }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", marginBottom: "20px" }}>
                Revenue by Gym
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" }}>
                {analyticsData.gymBreakdown.slice(0, 20).map((gym) => (
                  <div key={gym.gym_id} style={{
                    backgroundColor: "#2a2a2a",
                    padding: "16px",
                    borderRadius: "8px",
                  }}>
                    <div style={{ fontSize: "12px", color: "#aaa", marginBottom: "4px" }}>
                      {gym.gym_name}
                    </div>
                    <div style={{ fontSize: "18px", fontWeight: "700", color: "#FF5757" }}>
                      {formatCurrency(gym.revenue)}
                    </div>
                  </div>
                ))}
              </div>
              {analyticsData.gymBreakdown.length > 20 && (
                <p style={{ fontSize: "13px", color: "#888", marginTop: "16px", textAlign: "center" }}>
                  Showing top 20 gyms out of {analyticsData.gymBreakdown.length}
                </p>
              )}
            </div>
          )}
        </div>
      ) : (
        <p style={{ color: "#888", textAlign: "center", padding: "40px" }}>No data available</p>
      )}

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
