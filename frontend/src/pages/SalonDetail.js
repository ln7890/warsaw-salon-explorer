import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const DISTRICTS = [
  "Śródmieście", "Mokotów", "Praga-Południe", "Wola", "Białołęka",
  "Bielany", "Ursynów", "Bemowo", "Targówek", "Ochota",
  "Żoliborz", "Praga-Północ", "Wilanów", "Ursus", "Rembertów"
];

export default function SalonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [salon, setSalon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Edit form state
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");
  const [saveErr, setSaveErr] = useState("");

  useEffect(() => {
    fetch(`/api/salons/${id}`)
      .then((r) => {
        if (!r.ok) throw new Error("Salon not found");
        return r.json();
      })
      .then((data) => {
        setSalon(data);
        setForm({
          name: data.name,
          address: data.address,
          district: data.district,
          phone: data.phone || "",
          website: data.website || "",
          priceRange: data.priceRange,
          rating: data.rating,
          services: data.services.join(", "),
        });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSaveMsg("");
    setSaveErr("");
  }

  async function handleSave() {
    setSaving(true);
    setSaveMsg("");
    setSaveErr("");
    try {
      const payload = {
        ...form,
        rating: parseFloat(form.rating),
        services: form.services.split(",").map((s) => s.trim()).filter(Boolean),
      };
      const res = await fetch(`/api/salons/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to save");
      const updated = await res.json();
      setSalon(updated);
      setSaveMsg("✅ Changes saved successfully!");
    } catch {
      setSaveErr("❌ Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handleReset() {
    setForm({
      name: salon.name,
      address: salon.address,
      district: salon.district,
      phone: salon.phone || "",
      website: salon.website || "",
      priceRange: salon.priceRange,
      rating: salon.rating,
      services: salon.services.join(", "),
    });
    setSaveMsg("");
    setSaveErr("");
  }

  if (loading) return <div className="loading"><span className="loading-spinner">✂️</span>Loading...</div>;
  if (error) return <div className="empty">{error}</div>;

  return (
    <div>
      <div className="detail-back" onClick={() => navigate(-1)}>
        ← Back to all salons
      </div>

      <div className="detail-card">
        <div className="detail-header">
          <div className="detail-name">{salon.name}</div>
          <div className="detail-meta">
            <span>📍 {salon.district}</span>
            <span>⭐ {salon.rating.toFixed(1)} ({salon.reviewCount} reviews)</span>
            <span>{salon.priceRange}</span>
          </div>
        </div>

        <div className="detail-body">
          {/* Info grid */}
          <div className="detail-grid">
            <div className="detail-section">
              <h3>Address</h3>
              <p>{salon.address}</p>
            </div>
            <div className="detail-section">
              <h3>Phone</h3>
              <p>{salon.phone || <span style={{ color: "#9ca3af" }}>Not listed</span>}</p>
            </div>
            <div className="detail-section">
              <h3>Website</h3>
              <p>
                {salon.website ? (
                  <a href={salon.website} target="_blank" rel="noreferrer">
                    {salon.website}
                  </a>
                ) : (
                  <span style={{ color: "#9ca3af" }}>Not listed</span>
                )}
              </p>
            </div>
            <div className="detail-section">
              <h3>Price Range</h3>
              <p>{salon.priceRange === "$" ? "$ — Budget" : salon.priceRange === "$$" ? "$$ — Mid-range" : "$$$ — Premium"}</p>
            </div>
          </div>

          <div className="detail-section" style={{ marginBottom: "32px" }}>
            <h3>Services</h3>
            <div className="services-list" style={{ marginTop: "10px" }}>
              {salon.services.map((s) => (
                <span key={s} className="service-pill">{s}</span>
              ))}
            </div>
          </div>

          {/* Edit Form */}
          <div className="edit-section">
            <h2>Edit Details</h2>
            {form && (
              <div className="edit-form">
                <div className="form-group">
                  <label>Name</label>
                  <input name="name" value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="+48 000 000 000" />
                </div>
                <div className="form-group full-width">
                  <label>Address</label>
                  <input name="address" value={form.address} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>District</label>
                  <select name="district" value={form.district} onChange={handleChange}>
                    {DISTRICTS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Price Range</label>
                  <select name="priceRange" value={form.priceRange} onChange={handleChange}>
                    <option value="$">$ — Budget</option>
                    <option value="$$">$$ — Mid-range</option>
                    <option value="$$$">$$$ — Premium</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Website</label>
                  <input name="website" value={form.website} onChange={handleChange} placeholder="https://..." />
                </div>
                <div className="form-group">
                  <label>Rating (0–5)</label>
                  <input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={handleChange} />
                </div>
                <div className="form-group full-width">
                  <label>Services (comma-separated)</label>
                  <input name="services" value={form.services} onChange={handleChange} placeholder="Haircut, Coloring, Manicure" />
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                  <button className="btn btn-ghost" onClick={handleReset}>
                    Reset
                  </button>
                  {saveMsg && <span className="save-msg">{saveMsg}</span>}
                  {saveErr && <span className="save-err">{saveErr}</span>}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
