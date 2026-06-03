const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "data/salons.json");

function readAll() {
  const raw = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeAll(salons) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(salons, null, 2));
}

function getAll() {
  return readAll();
}

function getById(id) {
  return readAll().find((s) => s.id === Number(id)) || null;
}

function update(id, fields) {
  const salons = readAll();
  const idx = salons.findIndex((s) => s.id === Number(id));
  if (idx === -1) return null;
  // Only allow updating certain fields
  const allowed = ["name", "address", "district", "phone", "website", "services", "priceRange", "rating", "reviewCount"];
  allowed.forEach((key) => {
    if (fields[key] !== undefined) salons[idx][key] = fields[key];
  });
  writeAll(salons);
  return salons[idx];
}

module.exports = { getAll, getById, update };
