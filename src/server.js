require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const helmet = require("helmet");

connectDB();
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api/auth", require("./routes/auth_routes"));
app.use("/api/contacts", require("./routes/contact_routes"));
app.use("/api/activities", require("./routes/activity_routes"));
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
);

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
);