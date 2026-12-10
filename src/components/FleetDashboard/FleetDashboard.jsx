import React, { useMemo, useState } from "react";
import "./FleetDashboard.css";

export const STATUSES = ["active", "idle", "maintenance", "offline"];

export const SAMPLE_VEHICLES = [
  { id: "V-101", name: "Van 101", driver: "A. Rivera", status: "active", fuelPct: 72, odometerKm: 48210, nextServiceKm: 50000 },
  { id: "V-102", name: "Truck 102", driver: "J. Chen", status: "idle", fuelPct: 35, odometerKm: 120450, nextServiceKm: 121000 },
  { id: "V-103", name: "Van 103", driver: "S. Patel", status: "maintenance", fuelPct: 10, odometerKm: 90500, nextServiceKm: 90000 },
  { id: "V-104", name: "Car 104", driver: "M. Okafor", status: "active", fuelPct: 88, odometerKm: 15300, nextServiceKm: 20000 },
  { id: "V-105", name: "Truck 105", driver: "L. Novak", status: "offline", fuelPct: 50, odometerKm: 200100, nextServiceKm: 205000 },
];

export function summarize(vehicles) {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0]));
  let fuelTotal = 0;
  let serviceDue = 0;
  for (const v of vehicles) {
    if (v.status in byStatus) byStatus[v.status] += 1;
    fuelTotal += v.fuelPct;
    if (v.odometerKm >= v.nextServiceKm - 1000) serviceDue += 1;
  }
  return {
    total: vehicles.length,
    byStatus,
    avgFuelPct: vehicles.length ? Math.round(fuelTotal / vehicles.length) : 0,
    serviceDue,
  };
}

function StatCard({ label, value }) {
  return (
    <div className="fd-card">
      <div className="fd-card__value">{value}</div>
      <div className="fd-card__label">{label}</div>
    </div>
  );
}

export default function FleetDashboard({ vehicles = SAMPLE_VEHICLES }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");

  const summary = useMemo(() => summarize(vehicles), [vehicles]);
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return vehicles.filter(
      (v) =>
        (filter === "all" || v.status === filter) &&
        (!q || `${v.id} ${v.name} ${v.driver}`.toLowerCase().includes(q))
    );
  }, [vehicles, filter, query]);

  return (
    <section className="fd" aria-label="Fleet dashboard">
      <h2 className="fd__title">Fleet Dashboard</h2>

      <div className="fd__cards">
        <StatCard label="Total vehicles" value={summary.total} />
        <StatCard label="Active" value={summary.byStatus.active} />
        <StatCard label="In maintenance" value={summary.byStatus.maintenance} />
        <StatCard label="Avg fuel" value={`${summary.avgFuelPct}%`} />
        <StatCard label="Service due" value={summary.serviceDue} />
      </div>

      <div className="fd__controls">
        <input
          type="search"
          placeholder="Search vehicle or driver"
          aria-label="Search vehicles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Filter by status" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <table className="fd__table">
        <thead>
          <tr>
            <th>ID</th><th>Vehicle</th><th>Driver</th><th>Status</th><th>Fuel</th><th>Odometer (km)</th>
          </tr>
        </thead>
        <tbody>
          {visible.length === 0 ? (
            <tr><td colSpan={6} className="fd__empty">No vehicles match.</td></tr>
          ) : (
            visible.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.name}</td>
                <td>{v.driver}</td>
                <td><span className={`fd-badge fd-badge--${v.status}`}>{v.status}</span></td>
                <td>
                  <progress max="100" value={v.fuelPct} aria-label={`Fuel ${v.fuelPct}%`} /> {v.fuelPct}%
                </td>
                <td>{v.odometerKm.toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}
