"use client";

export default function Home() {
  // Mock data - replace with actual data
  const mockData = {
    support: {
      todayTickets: { gym: 2, client: 6 },
      totalTickets: { gym: 23, client: 67 },
      unresolvedTickets: { gym: 5, client: 12 },
    },
  };

  return (
    <div className="dashboard-container">
      {/* Support Tickets Section */}
      <div className="section-container">
        <h3 className="section-heading">
          Support <span style={{ color: "#FF5757" }}>Tickets</span> Dashboard
        </h3>
        <div className="row g-4">
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Today's Support Tickets</h6>
              </div>
              <div className="card-body-custom">
                <div className="ticket-breakdown">
                  <div className="ticket-item">
                    <span className="ticket-label">Fittbot business</span>
                    <span className="ticket-number">
                      {mockData.support.todayTickets.gym}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Fittbot</span>
                    <span className="ticket-number">
                      {mockData.support.todayTickets.client}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Total Support Tickets */}
          <div className="col-xl-4 col-lg-6 col-md-6">
            <div className="dashboard-card">
              <div className="card-header-custom">
                <h6 className="card-title">Total Support Tickets</h6>
              </div>
              <div className="card-body-custom">
                <div className="ticket-breakdown">
                  <div className="ticket-item">
                    <span className="ticket-label">Fittbot business</span>
                    <span className="ticket-number">
                      {mockData.support.totalTickets.gym}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Fittbot</span>
                    <span className="ticket-number">
                      {mockData.support.totalTickets.client}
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
                    <span className="ticket-label">Fittbot business</span>
                    <span className="ticket-number urgent">
                      {mockData.support.unresolvedTickets.gym}
                    </span>
                  </div>
                  <div className="ticket-item">
                    <span className="ticket-label">Fittbot</span>
                    <span className="ticket-number urgent">
                      {mockData.support.unresolvedTickets.client}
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
