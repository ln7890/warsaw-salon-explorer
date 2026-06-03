const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  let salons = db.getAll();

  const { district, service, search, sort, order } = req.query;

  if (district) {
    salons = salons.filter(
      (s) => s.district.toLowerCase() === district.toLowerCase(),
    );
  }

  if (service) {
    salons = salons.filter((s) =>
      s.services.some((sv) => sv.toLowerCase().includes(service.toLowerCase())),
    );
  }

  if (search) {
    const q = search.toLowerCase();
    salons = salons.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q),
    );
  }

  const sortKey = sort || "rating";
  const dir = order === "asc" ? 1 : -1;
  salons.sort((a, b) => {
    if (sortKey === "name") return dir * a.name.localeCompare(b.name);
    if (sortKey === "reviews") return dir * (a.reviewCount - b.reviewCount);
    return dir * (a.rating - b.rating); // default: rating desc
  });

  const list = salons.map(
    ({ id, name, district, rating, reviewCount, priceRange, services }) => ({
      id,
      name,
      district,
      rating,
      reviewCount,
      priceRange,
      topServices: services.slice(0, 3),
    }),
  );

  res.json({ total: list.length, salons: list });
});

router.get("/districts", (req, res) => {
  const salons = db.getAll();
  const districts = [...new Set(salons.map((s) => s.district))].sort();
  res.json(districts);
});

router.get("/services", (req, res) => {
  const salons = db.getAll();
  const all = salons.flatMap((s) => s.services);
  const services = [...new Set(all)].sort();
  res.json(services);
});

router.get("/:id", (req, res) => {
  const salon = db.getById(req.params.id);
  if (!salon) return res.status(404).json({ error: "Salon not found" });
  res.json(salon);
});

router.patch("/:id", (req, res) => {
  const updated = db.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: "Salon not found" });
  res.json(updated);
});

module.exports = router;
