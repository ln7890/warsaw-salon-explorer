import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <span className="stars">
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

export default function SalonList() {
  const navigate = useNavigate();

  const [salons, setSalons] = useState([]);
  const [total, setTotal] = useState(0);
  const [districts, setDistricts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");
  const [service, setService] = useState("");
  const [sort, setSort] = useState("rating");

  const fetchSalons = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (district) params.set("district", district);
    if (service) params.set("service", service);
    if (sort) params.set("sort", sort);
    params.set("order", "desc");

    try {
      const res = await fetch(`/api/salons?${params}`);
      const data = await res.json();
      setSalons(data.salons);
      setTotal(data.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [search, district, service, sort]);

  useEffect(() => {
    fetchSalons();
  }, [fetchSalons]);

  useEffect(() => {
    fetch("/api/salons/districts")
      .then((r) => r.json())
      .then(setDistricts)
      .catch(() => {});
    fetch("/api/salons/services")
      .then((r) => r.json())
      .then(setServices)
      .catch(() => {});
  }, []);

  return (
    <div>
      <div className="filters-bar">
        <input
          className="search-input"
          type="text"
          placeholder="Search salons..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="filter-select"
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        >
          <option value="">All Districts</option>
          {districts.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        <select
          className="filter-select"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="">All Services</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          className="filter-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="rating">Sort: Rating</option>
          <option value="reviews">Sort: Most Reviewed</option>
          <option value="name">Sort: Name A–Z</option>
        </select>
        <span className="results-count">
          {total} salon{total !== 1 ? "s" : ""}
        </span>
      </div>

      {loading ? (
        <div className="loading">
          <span className="loading-spinner">✂️</span>
          Loading salons...
        </div>
      ) : salons.length === 0 ? (
        <div className="empty">
          No salons found. Try adjusting your filters.
        </div>
      ) : (
        <div className="salon-grid">
          {salons.map((salon) => (
            <div
              key={salon.id}
              className="salon-card"
              onClick={() => navigate(`/salon/${salon.id}`)}
            >
              <div className="card-header">
                <span className="card-name">{salon.name}</span>
                <span className="price-badge">{salon.priceRange}</span>
              </div>
              <div className="card-district">📍 {salon.district}</div>
              <div className="card-rating">
                <Stars rating={salon.rating} />
                <span className="rating-num">{salon.rating.toFixed(1)}</span>
                <span className="review-count">
                  ({salon.reviewCount} reviews)
                </span>
              </div>
              <div className="card-services">
                {salon.topServices.map((s) => (
                  <span key={s} className="service-tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
