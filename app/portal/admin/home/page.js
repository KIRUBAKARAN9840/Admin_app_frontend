"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useRole } from "../../layout";
import axiosInstance from "@/lib/axios";

export default function Home() {
  const router = useRouter();
  const [fittbotTotalUsersFilter, setFittbotTotalUsersFilter] =
    useState("month");
  const [fittbotRevenueFilter, setFittbotRevenueFilter] = useState("month");
  const [fittbotSubscribedUsersFilter, setFittbotSubscribedUsersFilter] =
    useState("month");
  const [businessGymOwnersFilter, setBusinessGymOwnersFilter] =
    useState("month");
  const [businessGymsFilter, setBusinessGymsFilter] = useState("month");
  const [fittbotSubscriptionsFilter, setFittbotSubscriptionsFilter] =
    useState("total");
  const { role } = useRole();

  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    fittbot: {
      totalUsers: { today: 0, week: 0, month: 0, overall: 0 },
      revenue: { today: "₹0", week: "₹0", month: "₹0", overall: "₹0" },
      subscribedUsers: { today: 0, week: 0, month: 0, overall: 0 },
      monthlyRevenueTrends: [],
    },
    business: {
      gymOwners: { today: 0, week: 0, month: 0, overall: 0 },
      gyms: { today: 0, week: 0, month: 0, overall: 0 },
      dailyPassGyms: 0,
    },
    plans: {
      freeTrial: 0,
      complimentary: 0,
      fittbotSubscriptions: { total: 0, gold: 0, platinum: 0, diamond: 0 },
    },
    rewards: {
      total: 0,
      interested: 0,
    },
    support: {
      totalTickets: { gym: 0, client: 0 },
      unresolvedTickets: { gym: 0, client: 0 },
      resolvedToday: 0,
    },
    gymPlans: {
      sessionPlans: 0,
      membershipPlans: 0,
      dailyPass: 0,
    },
    gymPhotos: {
      studio: 0,
      onboard: 0,
      noUploads: 0,
    },
  });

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

  useEffect(() => {
    fetchDashboardData();
  }, [fittbotTotalUsersFilter, businessGymOwnersFilter, businessGymsFilter]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const params = {
        fittbot_filter: fittbotTotalUsersFilter,
        business_filter: businessGymOwnersFilter,
      };

      const response = await axiosInstance.get("/admin/dashboard/overview", {
        params,
      });

      if (response.data.success) {
        setDashboardData(response.data.data);
      } else {
        throw new Error(
          response.data.message || "Failed to fetch dashboard data"
        );
      }
    } catch (err) {
      console.error("[HOME-PAGE] Error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Use monthly revenue trends from API
  const monthlyRevenueData = dashboardData.fittbot.monthlyRevenueTrends;

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="section-container">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "300px",
              padding: "40px",
            }}
          >
            <div style={{ textAlign: "center" }}>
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
                Loading dashboard data...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Fittbot Section */}
      <div className="section-container">
        <h5 className="section-heading">
          <span style={{ color: "#FF5757" }}>Fitt</span>bot
        </h5>
        <div className="row g-4">
          {/* Total Users Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/users")}
            >
              <div className="card-header-custom">
                <h6 className="card-title">Total Users</h6>
                <select
                  className="filter-dropdown"
                  value={fittbotTotalUsersFilter}
                  onChange={(e) => setFittbotTotalUsersFilter(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                >
                  <option value="today">Today</option>
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="overall">Overall</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.fittbot.totalUsers[fittbotTotalUsersFilter]}
                </div>
              </div>
            </div>
          </div>

          {/* Total Revenue Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Total Revenue</h6>
                <select
                  className="filter-dropdown"
                  value={fittbotRevenueFilter}
                  onChange={(e) => setFittbotRevenueFilter(e.target.value)}
                >
                  <option value="today">Today</option>
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="overall">Overall</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.fittbot.revenue[fittbotRevenueFilter]}
                </div>
              </div>
            </div>
          </div>

          {/* Subscribed Users Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Subscribed Users</h6>
                <select
                  className="filter-dropdown"
                  value={fittbotSubscribedUsersFilter}
                  onChange={(e) =>
                    setFittbotSubscribedUsersFilter(e.target.value)
                  }
                >
                  <option value="today">Today</option>
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="overall">Overall</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {
                    dashboardData.fittbot.subscribedUsers[
                      fittbotSubscribedUsersFilter
                    ]
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fittbot Business Section */}
      <div className="section-container">
        <h3 className="section-heading">
          {" "}
          <span style={{ color: "#FF5757" }}>Fittbot</span> Business
        </h3>
        <div className="row g-4">
          {/* Gym Owners Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/gymowners")}
            >
              <div className="card-header-custom">
                <h6 className="card-title">Actual Gyms</h6>
                <select
                  className="filter-dropdown"
                  value={businessGymOwnersFilter}
                  onChange={(e) => setBusinessGymOwnersFilter(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                >
                  <option value="today">Today</option>
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="overall">Overall</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.business.gymOwners[businessGymOwnersFilter]}
                </div>
              </div>
            </div>
          </div>

          {/* Gyms Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/stats")}
            >
              <div className="card-header-custom">
                <h6 className="card-title">Onboarded Gyms</h6>
                <select
                  className="filter-dropdown"
                  value={businessGymsFilter}
                  onChange={(e) => setBusinessGymsFilter(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                >
                  <option value="today">Today</option>
                  <option value="week">Last 7 days</option>
                  <option value="month">Last 30 days</option>
                  <option value="overall">Overall</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.business.gyms[businessGymsFilter]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Plans Section */}
      <div className="section-container">
        <h3 className="section-heading">
          <span style={{ color: "#FF5757" }}>Plans</span>
        </h3>
        <div className="row g-4">
          {/* Free Trial Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Free Trial</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.plans.freeTrial}
                </div>
                <div className="metric-change positive">Active Users</div>
              </div>
            </div>
          </div>

          {/* Fittbot Subscriptions Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Fittbot Subscriptions</h6>
                <select
                  className="filter-dropdown"
                  value={fittbotSubscriptionsFilter}
                  onChange={(e) =>
                    setFittbotSubscriptionsFilter(e.target.value)
                  }
                >
                  <option value="total">Total</option>
                  <option value="gold">Gold</option>
                  <option value="platinum">Platinum</option>
                  <option value="diamond">Diamond</option>
                </select>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {
                    dashboardData.plans.fittbotSubscriptions[
                      fittbotSubscriptionsFilter
                    ]
                  }
                </div>
                <div className="metric-change positive">
                  {fittbotSubscriptionsFilter === "total"
                    ? "All Plans"
                    : fittbotSubscriptionsFilter === "gold"
                    ? "1 Month"
                    : fittbotSubscriptionsFilter === "platinum"
                    ? "6 Months"
                    : "12 Months"}
                </div>
              </div>
            </div>
          </div>

          {/* Complimentary Subscriptions Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Complimentary Subscriptions</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.plans.complimentary}
                </div>
                <div className="metric-change positive">Total Users</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gym Plans Section */}
      <div className="section-container">
        <h3 className="section-heading">
          <span style={{ color: "#FF5757" }}>Gym</span> Plans
        </h3>
        <div className="row g-4">
          {/* Session Plans Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => (window.location.href = "/portal/admin/gymplans?type=session")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Session Plans</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPlans.sessionPlans}
                </div>
              </div>
            </div>
          </div>

          {/* Membership Plans Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => (window.location.href = "/portal/admin/gymplans?type=membership")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Membership Plans</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPlans.membershipPlans}
                </div>
              </div>
            </div>
          </div>

          {/* Daily Pass Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => (window.location.href = "/portal/admin/gymplans?type=dailyPass")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Daily Pass</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPlans.dailyPass}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gym Photos Details Section */}
      <div className="section-container">
        <h3 className="section-heading">
          <span style={{ color: "#FF5757" }}>Gym</span> Photos Details
        </h3>
        <div className="row g-4">
          {/* Studio Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/gymphotos?type=studio")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Verified Studio</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPhotos.studio || 0}
                </div>
              </div>
            </div>
          </div>

          {/* Onboard Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/gymphotos?type=onboard")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Pending Photo verification</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPhotos.onboard || 0}
                </div>
              </div>
            </div>
          </div>

          {/* No Uploads Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div
              className="dashboard-card"
              style={{ cursor: "pointer" }}
              onClick={() => router.push("/portal/admin/gymphotos?type=noUploads")}
            >
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Photos Not Uploaded</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.gymPhotos.noUploads || 0}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fittbot Rewards Section */}
      <div className="section-container">
        <h3 className="section-heading">
          <span style={{ color: "#FF5757" }}>Fittbot</span> Rewards
        </h3>
        <div className="row g-4">
          {/* Modal Shown Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Modal Shown</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.rewards.total || 0}
                </div>
              </div>
            </div>
          </div>

          {/* Interest Shown Card */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Interest Shown</h6>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">
                  {dashboardData.rewards.interested || 0}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monthly Revenue Trends Chart */}
      <div className="section-container">
        <div className="dashboard-card chart-card">
          <div className="card-header-custom">
            <h3 className="card-title py-2">
              Monthly <span style={{ color: "#FF5757" }}>Revenue</span> Trends
            </h3>
          </div>
          <div className="chart-container">
            {monthlyRevenueData && monthlyRevenueData.length > 0 ? (
              <>
                <svg
                  className="revenue-chart"
                  viewBox="0 0 600 250"
                  style={{ width: "100%", height: "auto" }}
                >
                  <defs>
                    <linearGradient
                      id="gradient"
                      x1="0%"
                      y1="0%"
                      x2="0%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="rgba(54, 162, 235, 0.3)" />
                      <stop offset="100%" stopColor="rgba(54, 162, 235, 0.1)" />
                    </linearGradient>
                  </defs>
                  {(() => {
                    const maxRevenue = Math.max(
                      ...monthlyRevenueData.map((d) => d.revenue),
                      1
                    );
                    const width = 600;
                    const height = 250;
                    const paddingLeft = 50;
                    const paddingRight = 30;
                    const paddingTop = 40;
                    const paddingBottom = 40;
                    const chartWidth = width - paddingLeft - paddingRight;
                    const chartHeight = height - paddingTop - paddingBottom;
                    const spacing =
                      chartWidth / (monthlyRevenueData.length - 1 || 1);

                    // Generate path for area fill
                    const areaPath =
                      monthlyRevenueData
                        .map((point, index) => {
                          const x = paddingLeft + index * spacing;
                          const y =
                            paddingTop +
                            chartHeight -
                            (point.revenue / maxRevenue) * chartHeight;
                          return `${index === 0 ? "M" : "L"} ${x} ${y}`;
                        })
                        .join(" ") +
                      ` L ${paddingLeft + chartWidth} ${
                        paddingTop + chartHeight
                      } L ${paddingLeft} ${paddingTop + chartHeight} Z`;

                    // Generate path for line
                    const linePath = monthlyRevenueData
                      .map((point, index) => {
                        const x = paddingLeft + index * spacing;
                        const y =
                          paddingTop +
                          chartHeight -
                          (point.revenue / maxRevenue) * chartHeight;
                        return `${index === 0 ? "M" : "L"} ${x} ${y}`;
                      })
                      .join(" ");

                    return (
                      <>
                        {/* Grid lines */}
                        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
                          <line
                            key={i}
                            x1={paddingLeft}
                            y1={paddingTop + chartHeight * (1 - ratio)}
                            x2={paddingLeft + chartWidth}
                            y2={paddingTop + chartHeight * (1 - ratio)}
                            stroke="#3a3a3a"
                            strokeWidth="1"
                            strokeDasharray="5,5"
                          />
                        ))}

                        {/* Area and line */}
                        <path d={areaPath} fill="url(#gradient)" />
                        <path
                          d={linePath}
                          stroke="#36A2EB"
                          strokeWidth="3"
                          fill="none"
                        />

                        {/* Data points and labels */}
                        {monthlyRevenueData.map((point, index) => {
                          const x = paddingLeft + index * spacing;
                          const y =
                            paddingTop +
                            chartHeight -
                            (point.revenue / maxRevenue) * chartHeight;

                          // Format display: revenue is already in thousands from backend
                          let displayValue;
                          if (point.revenue >= 1) {
                            // Round to 1 decimal if >= 1K
                            displayValue = `₹${
                              Math.round(point.revenue * 10) / 10
                            }K`;
                          } else if (point.revenue > 0) {
                            // Show actual rupees if less than 1K
                            displayValue = `₹${Math.round(
                              point.revenue * 1000
                            )}`;
                          } else {
                            displayValue = `₹0`;
                          }

                          return (
                            <g key={index}>
                              <circle cx={x} cy={y} r="5" fill="#36A2EB" />
                              <text
                                x={x}
                                y={y - 12}
                                textAnchor="middle"
                                fill="#ccc"
                                fontSize="12"
                                fontWeight="600"
                              >
                                {displayValue}
                              </text>
                              <text
                                x={x}
                                y={paddingTop + chartHeight + 25}
                                textAnchor="middle"
                                fill="#888"
                                fontSize="13"
                              >
                                {point.month}
                              </text>
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>
              </>
            ) : (
              <div
                style={{ textAlign: "center", padding: "40px", color: "#888" }}
              >
                No revenue data available
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Support Tickets Section */}
      <div className="section-container">
        <h3 className="section-heading">
          <span style={{ color: "#FF5757" }}>Support</span> Tickets
        </h3>
        <div className="row g-4">
          {/* Total Support Tickets */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Total Support Tickets</h6>
              </div>
              <div className="card-body-custom">
                <div className="ticket-breakdown">
                  <div className="ticket-item">
                    <span className="ticket-label">Gym</span>
                    <span className="ticket-number">
                      {dashboardData.support.totalTickets.gym}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Client</span>
                    <span className="ticket-number">
                      {dashboardData.support.totalTickets.client}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Unresolved Tickets */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Unresolved Tickets</h6>
              </div>
              <div className="card-body-custom">
                <div className="ticket-breakdown">
                  <div className="ticket-item">
                    <span className="ticket-label">Gym</span>
                    <span className="ticket-number urgent">
                      {dashboardData.support.unresolvedTickets.gym}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Client</span>
                    <span className="ticket-number urgent">
                      {dashboardData.support.unresolvedTickets.client}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
