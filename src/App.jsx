import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const API = "http://localhost:5000/api";

const COLORS = ["#1F5C99", "#2E86C1", "#5DADE2", "#A9CCE3", "#D6EAF8", "#85C1E9"];

function useApi(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API}/${endpoint}`)
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [endpoint]);

  return { data, loading, error };
}

function SummaryCards() {
  const { data, loading } = useApi("summary");

  const cards = data
    ? [
        { label: "Total Patients", value: data.total_patients?.toLocaleString() ?? "N/A", icon: "Hospital" },
        { label: "Avg Stay (days)", value: data.avg_stay_days ?? "N/A", icon: "Calendar" },
        { label: "Top Department", value: data.top_department ?? "N/A", icon: "Dept" },
        { label: "Common Severity", value: data.most_common_severity ?? "N/A", icon: "Risk" },
      ]
    : [];

  if (loading) {
    return (
      <div className="cards-grid">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="card skeleton" />
        ))}
      </div>
    );
  }

  return (
    <div className="cards-grid">
      {cards.map((c) => (
        <div key={c.label} className="card">
          <span className="card-icon">{c.icon}</span>
          <div>
            <div className="card-value">{c.value}</div>
            <div className="card-label">{c.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AgeDistribution() {
  const { data, loading } = useApi("age-distribution");

  return (
    <div className="chart-card">
      <h2 className="chart-title">Patient Age Distribution</h2>
      {loading ? (
        <div className="skeleton chart-skeleton" />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF4FB" />
            <XAxis dataKey="age_group" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #A9CCE3" }} />
            <Bar dataKey="count" fill="#1F5C99" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function SeverityDistribution() {
  const { data, loading } = useApi("severity-distribution");

  return (
    <div className="chart-card">
      <h2 className="chart-title">Severity of Illness</h2>
      {loading ? (
        <div className="skeleton chart-skeleton" />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <PieChart>
            <Pie data={data} dataKey="count" nameKey="severity" cx="50%" cy="50%" outerRadius={90} label>
              {data?.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip contentStyle={{ borderRadius: 8 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function AdmissionTrends() {
  const { data, loading } = useApi("admission-trends");

  return (
    <div className="chart-card">
      <h2 className="chart-title">Admissions by Type</h2>
      {loading ? (
        <div className="skeleton chart-skeleton" />
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data} layout="vertical" margin={{ top: 10, right: 20, left: 60, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF4FB" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis dataKey="admission_type" type="category" tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #A9CCE3" }} />
            <Bar dataKey="count" fill="#2E86C1" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

function DiseaseFrequency() {
  const { data, loading } = useApi("disease-frequency");

  return (
    <div className="chart-card chart-card--full">
      <h2 className="chart-title">Top 10 Departments / Diagnoses</h2>
      {loading ? (
        <div className="skeleton chart-skeleton" />
      ) : (
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#EEF4FB" />
            <XAxis dataKey="name" tick={{ fontSize: 11, angle: -35, textAnchor: "end" }} interval={0} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #A9CCE3" }} />
            <Bar dataKey="count" fill="#5DADE2" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-logo">HPD</div>
          <div>
            <h1 className="header-title">Hospital Patient Dashboard</h1>
          </div>
        </div>
      </header>

      <main className="main">
        <SummaryCards />
        <div className="charts-grid">
          <AgeDistribution />
          <SeverityDistribution />
          <AdmissionTrends />
          <DiseaseFrequency />
        </div>
      </main>

      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Segoe UI', sans-serif;
          background: #F0F6FC;
          color: #1A2E42;
        }

        .app { min-height: 100vh; }

        .header {
          background: linear-gradient(135deg, #1F5C99 0%, #2E86C1 100%);
          padding: 24px 32px;
          box-shadow: 0 2px 12px rgba(31,92,153,0.3);
        }
        .header-inner { display: flex; align-items: center; gap: 16px; max-width: 1200px; margin: 0 auto; }
        .header-logo { font-size: 24px; font-weight: 700; color: #FFFFFF; }
        .header-title { color: #FFFFFF; font-size: 22px; font-weight: 700; letter-spacing: -0.3px; }
        .header-sub { color: #A9CCE3; font-size: 13px; margin-top: 2px; }

        .main { max-width: 1200px; margin: 0 auto; padding: 28px 24px; }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-bottom: 24px;
        }
        .card {
          background: #FFFFFF;
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 1px 6px rgba(31,92,153,0.1);
          border-left: 4px solid #1F5C99;
        }
        .card-icon { font-size: 16px; font-weight: 600; color: #1F5C99; }
        .card-value { font-size: 22px; font-weight: 700; color: #1F5C99; }
        .card-label { font-size: 12px; color: #7F9BB3; margin-top: 2px; text-transform: uppercase; letter-spacing: 0.5px; }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }
        .chart-card {
          background: #FFFFFF;
          border-radius: 12px;
          padding: 20px 24px;
          box-shadow: 0 1px 6px rgba(31,92,153,0.1);
        }
        .chart-card--full { grid-column: 1 / -1; }
        .chart-title {
          font-size: 14px;
          font-weight: 600;
          color: #1A2E42;
          margin-bottom: 16px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .skeleton {
          background: linear-gradient(90deg, #EEF4FB 25%, #D6EAF8 50%, #EEF4FB 75%);
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
          border-radius: 8px;
        }
        .chart-skeleton { height: 260px; width: 100%; }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }

        @media (max-width: 768px) {
          .charts-grid { grid-template-columns: 1fr; }
          .chart-card--full { grid-column: 1; }
        }
      `}</style>
    </div>
  );
}
