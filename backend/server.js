const express = require("express");
const cors = require("cors");
const salonsRouter = require("./routes/salons");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/salons", salonsRouter);

app.get("/", (req, res) => {
  res.json({ message: "Warsaw Salon API" });
});

app.listen(PORT, () => {
  console.log(`server running http://localhost:${PORT}`);
});
