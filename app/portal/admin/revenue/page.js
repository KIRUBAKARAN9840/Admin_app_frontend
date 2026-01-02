"use client";
import { useState, useMemo } from "react";

const AVAILABLE_YEARS = [2020, 2021, 2022, 2023, 2024, 2025];
const MONTH_ORDER = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
import {
  FaSearch,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaChevronLeft,
  FaChevronRight,
  FaRupeeSign,
  FaDownload,
  FaTimes,
} from "react-icons/fa";

export default function Revenue() {
  // State for filters
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState(2025);
  const [sortField, setSortField] = useState("month");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [chartYear, setChartYear] = useState(2025);
  const [chartView, setChartView] = useState("year"); // 'year' or 'overall'

  // Export modal state
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportData, setExportData] = useState(null);
  const [exportType, setExportType] = useState(""); // 'card' or 'row'

  // Available years (last 5 years)
  const years = AVAILABLE_YEARS;

  // Plans from users component
  const plans = [
    "Smart Plan",
    "Gold Plan",
    "Platinum Plan",
    "Diamond Plan",
    "Pro Plan",
    "Ultimate Plan",
  ];

  // Mock revenue data for cards
  const revenueCards = {
    today: "₹75,000",
    thisMonth: "₹18,50,000",
    overall: "₹2,45,75,000",
  };

  // Mock monthly revenue data for all years
  const [allRevenueData] = useState({
    2025: [
      { month: "Jan", amount: 1200000, topPlan: "Platinum Plan" },
      { month: "Feb", amount: 1350000, topPlan: "Diamond Plan" },
      { month: "Mar", amount: 1180000, topPlan: "Gold Plan" },
      { month: "Apr", amount: 1420000, topPlan: "Platinum Plan" },
      { month: "May", amount: 1380000, topPlan: "Ultimate Plan" },
      { month: "Jun", amount: 1650000, topPlan: "Diamond Plan" },
      { month: "Jul", amount: 1720000, topPlan: "Platinum Plan" },
    ],
    2024: [
      { month: "Jan", amount: 1200000, topPlan: "Platinum Plan" },
      { month: "Feb", amount: 1350000, topPlan: "Diamond Plan" },
      { month: "Mar", amount: 1180000, topPlan: "Gold Plan" },
      { month: "Apr", amount: 1420000, topPlan: "Platinum Plan" },
      { month: "May", amount: 1380000, topPlan: "Ultimate Plan" },
      { month: "Jun", amount: 1650000, topPlan: "Diamond Plan" },
      { month: "Jul", amount: 1720000, topPlan: "Platinum Plan" },
      { month: "Aug", amount: 1580000, topPlan: "Pro Plan" },
      { month: "Sep", amount: 1690000, topPlan: "Ultimate Plan" },
      { month: "Oct", amount: 1750000, topPlan: "Diamond Plan" },
      { month: "Nov", amount: 1620000, topPlan: "Platinum Plan" },
      { month: "Dec", amount: 1850000, topPlan: "Ultimate Plan" },
    ],
    2023: [
      { month: "Jan", amount: 980000, topPlan: "Gold Plan" },
      { month: "Feb", amount: 1120000, topPlan: "Platinum Plan" },
      { month: "Mar", amount: 1050000, topPlan: "Smart Plan" },
      { month: "Apr", amount: 1180000, topPlan: "Gold Plan" },
      { month: "May", amount: 1250000, topPlan: "Platinum Plan" },
      { month: "Jun", amount: 1320000, topPlan: "Diamond Plan" },
      { month: "Jul", amount: 1280000, topPlan: "Pro Plan" },
      { month: "Aug", amount: 1350000, topPlan: "Platinum Plan" },
      { month: "Sep", amount: 1420000, topPlan: "Ultimate Plan" },
      { month: "Oct", amount: 1380000, topPlan: "Diamond Plan" },
      { month: "Nov", amount: 1450000, topPlan: "Platinum Plan" },
      { month: "Dec", amount: 1520000, topPlan: "Ultimate Plan" },
    ],
    2022: [
      { month: "Jan", amount: 750000, topPlan: "Smart Plan" },
      { month: "Feb", amount: 820000, topPlan: "Gold Plan" },
      { month: "Mar", amount: 880000, topPlan: "Smart Plan" },
      { month: "Apr", amount: 920000, topPlan: "Gold Plan" },
      { month: "May", amount: 950000, topPlan: "Platinum Plan" },
      { month: "Jun", amount: 1020000, topPlan: "Gold Plan" },
      { month: "Jul", amount: 1080000, topPlan: "Platinum Plan" },
      { month: "Aug", amount: 1120000, topPlan: "Diamond Plan" },
      { month: "Sep", amount: 1150000, topPlan: "Platinum Plan" },
      { month: "Oct", amount: 1180000, topPlan: "Pro Plan" },
      { month: "Nov", amount: 1220000, topPlan: "Diamond Plan" },
      { month: "Dec", amount: 1280000, topPlan: "Platinum Plan" },
    ],
    2021: [
      { month: "Jan", amount: 520000, topPlan: "Smart Plan" },
      { month: "Feb", amount: 580000, topPlan: "Smart Plan" },
      { month: "Mar", amount: 620000, topPlan: "Gold Plan" },
      { month: "Apr", amount: 660000, topPlan: "Smart Plan" },
      { month: "May", amount: 720000, topPlan: "Gold Plan" },
      { month: "Jun", amount: 780000, topPlan: "Platinum Plan" },
      { month: "Jul", amount: 820000, topPlan: "Gold Plan" },
      { month: "Aug", amount: 850000, topPlan: "Platinum Plan" },
      { month: "Sep", amount: 890000, topPlan: "Gold Plan" },
      { month: "Oct", amount: 920000, topPlan: "Platinum Plan" },
      { month: "Nov", amount: 950000, topPlan: "Diamond Plan" },
      { month: "Dec", amount: 980000, topPlan: "Platinum Plan" },
    ],
    2020: [
      { month: "Jan", amount: 320000, topPlan: "Smart Plan" },
      { month: "Feb", amount: 350000, topPlan: "Smart Plan" },
      { month: "Mar", amount: 280000, topPlan: "Smart Plan" },
      { month: "Apr", amount: 220000, topPlan: "Smart Plan" },
      { month: "May", amount: 250000, topPlan: "Smart Plan" },
      { month: "Jun", amount: 320000, topPlan: "Gold Plan" },
      { month: "Jul", amount: 380000, topPlan: "Smart Plan" },
      { month: "Aug", amount: 420000, topPlan: "Gold Plan" },
      { month: "Sep", amount: 450000, topPlan: "Smart Plan" },
      { month: "Oct", amount: 480000, topPlan: "Gold Plan" },
      { month: "Nov", amount: 520000, topPlan: "Platinum Plan" },
      { month: "Dec", amount: 550000, topPlan: "Gold Plan" },
    ],
  });

  // Get overall data (combine all years)
  const overallRevenueData = useMemo(() => {
    const combined = [];
    years.forEach((year) => {
      (allRevenueData[year] || []).forEach((month) => {
        combined.push({
          ...month,
          year,
          displayMonth: `${month.month} ${year}`,
        });
      });
    });
    return combined.sort((a, b) => {
      if (a.year !== b.year) return b.year - a.year;
      return MONTH_ORDER.indexOf(b.month) - MONTH_ORDER.indexOf(a.month);
    });
  }, [allRevenueData, years]);

  // Get current data based on selected year
  const currentData = useMemo(() => {
    if (selectedYear === "overall") {
      return overallRevenueData;
    }
    return allRevenueData[selectedYear] || [];
  }, [selectedYear, overallRevenueData, allRevenueData]);

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = currentData.filter((item) => {
      const searchMatch =
        item.month.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.topPlan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.amount.toString().includes(searchTerm);

      return searchMatch;
    });

    // Sort data
    filtered.sort((a, b) => {
      let aValue, bValue;

      if (sortField === "month") {
        aValue = MONTH_ORDER.indexOf(a.month);
        bValue = MONTH_ORDER.indexOf(b.month);
      } else if (sortField === "amount") {
        aValue = a.amount;
        bValue = b.amount;
      } else if (sortField === "topPlan") {
        aValue = a.topPlan;
        bValue = b.topPlan;
      }

      if (sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [currentData, searchTerm, sortField, sortOrder]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredAndSortedData.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // Chart data
  const chartData = useMemo(() => {
    if (chartView === "overall") {
      // Show yearly totals
      return years.map((year) => {
        const yearTotal = (allRevenueData[year] || []).reduce(
          (sum, month) => sum + month.amount,
          0
        );
        return {
          label: year.toString(),
          amount: yearTotal / 100000, // Convert to lakhs for better visualization
        };
      });
    }

    // Show monthly data for selected year
    return (allRevenueData[chartYear] || []).map((month) => ({
      label: month.month,
      amount: month.amount / 100000, // Convert to lakhs
    }));
  }, [chartView, chartYear, years, allRevenueData]);

  // Export functions
  const handleExportCard = (cardType) => {
    let data;
    switch (cardType) {
      case "today":
        data = { type: "Today's Revenue", amount: revenueCards.today };
        break;
      case "thisMonth":
        data = { type: "This Month's Revenue", amount: revenueCards.thisMonth };
        break;
      case "overall":
        data = { type: "Overall Revenue", amount: revenueCards.overall };
        break;
      default:
        data = null;
    }

    setExportData(data);
    setExportType("card");
    setShowExportModal(true);
  };

  const handleExportRow = (rowData) => {
    setExportData(rowData);
    setExportType("row");
    setShowExportModal(true);
  };

  const confirmExport = () => {
    // Close modal and reset state
    setShowExportModal(false);
    setExportData(null);
    setExportType("");
  };

  const cancelExport = () => {
    setShowExportModal(false);
    setExportData(null);
    setExportType("");
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setCurrentPage(1);
    if (filterType === "search") setSearchTerm(value);
    if (filterType === "year") setSelectedYear(value);
  };

  // Handle sort
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Get pagination numbers
  const getPaginationNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="revenue-container">
      {/* Header */}
      <div className="revenue-header">
        <h2 className="revenue-title">
          <span style={{ color: "#FF5757" }}>Revenue</span> Analytics
        </h2>
      </div>

      {/* Revenue Cards */}
      <div className="section-container">
        <div className="row g-4">
          {/* Today's Revenue */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Today&rsquo;s Revenue</h6>
                <button
                  className="btn btn-sm"
                  onClick={() => handleExportCard("today")}
                  style={{
                    background: "#FF5757",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <FaDownload size={10} />
                  Export
                </button>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">{revenueCards.today}</div>
                <div className="metric-change positive">+18%</div>
              </div>
            </div>
          </div>

          {/* This Month's Revenue */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">This Month&rsquo;s Revenue</h6>
                <button
                  className="btn btn-sm"
                  onClick={() => handleExportCard("thisMonth")}
                  style={{
                    background: "#FF5757",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <FaDownload size={10} />
                  Export
                </button>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">{revenueCards.thisMonth}</div>
                <div className="metric-change positive">+12%</div>
              </div>
            </div>
          </div>

          {/* Overall Revenue */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom extra-space">
                <h6 className="card-title">Overall Revenue</h6>
                <button
                  className="btn btn-sm"
                  onClick={() => handleExportCard("overall")}
                  style={{
                    background: "#FF5757",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    padding: "4px 8px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <FaDownload size={10} />
                  Export
                </button>
              </div>
              <div className="card-body-custom">
                <div className="metric-number">{revenueCards.overall}</div>
                <div className="metric-change positive">+25%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="section-container">
        <div className="filters-section">
          <div className="row pb-0">
            <div className="col-lg-3 col-md-6 col-sm-12">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by month, plan, amount..."
                  value={searchTerm}
                  onChange={(e) => handleFilterChange("search", e.target.value)}
                />
              </div>
            </div>

            <div className="col-lg-2 col-md-6 col-sm-12">
              <select
                className="filter-select"
                value={selectedYear}
                onChange={(e) =>
                  handleFilterChange(
                    "year",
                    e.target.value === "overall"
                      ? "overall"
                      : parseInt(e.target.value)
                  )
                }
              >
                <option value="overall">All Years</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Table */}
      <div className="section-container">
        <div className="table-container">
          <div className="table-responsive">
            <table className="revenue-table">
              <thead>
                <tr>
                  <th onClick={() => handleSort("month")} className="sortable">
                    Month
                    {sortField === "month" &&
                      (sortOrder === "asc" ? <FaSortUp /> : <FaSortDown />)}
                  </th>
                  <th onClick={() => handleSort("amount")} className="sortable">
                    Amount (INR)
                    {sortField === "amount" &&
                      (sortOrder === "asc" ? <FaSortUp /> : <FaSortDown />)}
                  </th>
                  <th
                    onClick={() => handleSort("topPlan")}
                    className="sortable"
                  >
                    Top Plan
                    {sortField === "topPlan" &&
                      (sortOrder === "asc" ? <FaSortUp /> : <FaSortDown />)}
                  </th>
                  <th style={{ width: "100px", textAlign: "center" }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.length > 0 ? (
                  paginatedData.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <div className="month-cell">
                          {selectedYear === "overall"
                            ? item.displayMonth
                            : item.month}
                        </div>
                      </td>
                      <td>
                        <div className="amount-cell">
                          <FaRupeeSign className="rupee-icon" />
                          {formatCurrency(item.amount).replace("₹", "")}
                        </div>
                      </td>
                      <td>
                        <span className="plan-badge">{item.topPlan}</span>
                      </td>
                      <td style={{ textAlign: "center" }}>
                        <button
                          className="btn btn-sm"
                          onClick={() => handleExportRow(item)}
                          style={{
                            background: "#FF5757",
                            color: "white",
                            border: "none",
                            borderRadius: "4px",
                            padding: "4px 8px",
                            fontSize: "12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "4px",
                            margin: "0 auto",
                          }}
                        >
                          <FaDownload size={10} />
                          Export
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="no-data">
                      No revenue data found matching your criteria
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination-container">
            <div className="pagination-info">
              Showing {startIndex + 1} to{" "}
              {Math.min(
                startIndex + itemsPerPage,
                filteredAndSortedData.length
              )}{" "}
              of {filteredAndSortedData.length} entries
            </div>

            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <FaChevronLeft />
              </button>

              {getPaginationNumbers().map((page, index) => (
                <button
                  key={index}
                  className={`pagination-btn ${
                    page === currentPage ? "active" : ""
                  } ${page === "..." ? "dots" : ""}`}
                  onClick={() =>
                    typeof page === "number" && setCurrentPage(page)
                  }
                  disabled={page === "..."}
                >
                  {page}
                </button>
              ))}

              <button
                className="pagination-btn"
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                <FaChevronRight />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Revenue Trends Chart */}
      <div className="section-container">
        <div className="dashboard-card chart-card">
          <div className="card-header-custom">
            <h3 className="card-title py-2">
              Revenue <span style={{ color: "#FF5757" }}>Trends</span>
            </h3>
            <div className="chart-controls">
              <select
                className="filter-dropdown"
                value={chartView}
                onChange={(e) => setChartView(e.target.value)}
              >
                <option value="year">Monthly View</option>
                <option value="overall">Yearly View</option>
              </select>
              {chartView === "year" && (
                <select
                  className="filter-dropdown ml-2"
                  value={chartYear}
                  onChange={(e) => setChartYear(parseInt(e.target.value))}
                >
                  {years.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>
          <div className="chart-container">
            <svg className="revenue-chart" viewBox="0 0 400 200">
              <defs>
                <linearGradient
                  id="revenueGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="rgba(255, 87, 87, 0.3)" />
                  <stop offset="100%" stopColor="rgba(255, 87, 87, 0.1)" />
                </linearGradient>
              </defs>

              {/* Generate path based on chart data */}
              {chartData.length > 0 && (
                <>
                  <path
                    d={`M 0 ${200 - chartData[0].amount * 4} ${chartData
                      .map(
                        (point, index) =>
                          `L ${index * (400 / (chartData.length - 1))} ${
                            200 - point.amount * 4
                          }`
                      )
                      .join(" ")} L 400 200 L 0 200 Z`}
                    fill="url(#revenueGradient)"
                  />
                  <path
                    d={`M 0 ${200 - chartData[0].amount * 4} ${chartData
                      .map(
                        (point, index) =>
                          `L ${index * (400 / (chartData.length - 1))} ${
                            200 - point.amount * 4
                          }`
                      )
                      .join(" ")}`}
                    stroke="#FF5757"
                    strokeWidth="3"
                    fill="none"
                  />
                  {chartData.map((point, index) => (
                    <circle
                      key={index}
                      cx={index * (400 / (chartData.length - 1))}
                      cy={200 - point.amount * 4}
                      r="4"
                      fill="#FF5757"
                    />
                  ))}
                </>
              )}
            </svg>
            <div className="chart-labels">
              {chartData.map((point, index) => (
                <span key={index} className="chart-label">
                  {point.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Export Confirmation Modal */}
      {showExportModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={cancelExport}
        >
          <div
            style={{
              backgroundColor: "white",
              borderRadius: "8px",
              padding: "24px",
              maxWidth: "400px",
              width: "90%",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <h3 style={{ margin: 0, color: "#333", fontSize: "18px" }}>
                Confirm Export
              </h3>
              <button
                onClick={cancelExport}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "20px",
                  cursor: "pointer",
                  color: "#666",
                }}
              >
                <FaTimes />
              </button>
            </div>

            <div style={{ marginBottom: "20px", color: "#666" }}>
              {exportType === "card" ? (
                <p>
                  Are you sure you want to export{" "}
                  <strong>{exportData?.type}</strong>?
                  <br />
                  <span style={{ fontSize: "14px", color: "#888" }}>
                    Amount: {exportData?.amount}
                  </span>
                </p>
              ) : (
                <p>
                  Are you sure you want to export data for{" "}
                  <strong>
                    {selectedYear === "overall"
                      ? exportData?.displayMonth
                      : `${exportData?.month} ${selectedYear}`}
                  </strong>
                  ?
                  <br />
                  <span style={{ fontSize: "14px", color: "#888" }}>
                    Amount: {formatCurrency(exportData?.amount)}
                  </span>
                </p>
              )}
            </div>

            <div
              style={{
                display: "flex",
                gap: "12px",
                justifyContent: "flex-end",
              }}
            >
              <button
                onClick={cancelExport}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #ddd",
                  borderRadius: "4px",
                  background: "white",
                  color: "#666",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Cancel
              </button>
              <button
                onClick={confirmExport}
                style={{
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: "4px",
                  background: "#FF5757",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <FaDownload size={12} />
                Export
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
