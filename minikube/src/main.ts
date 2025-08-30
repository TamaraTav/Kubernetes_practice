import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();
const PORT = parseInt(process.env.PORT || "8000", 10);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Global state for database connection simulation
let dbReady = false;

// Simulate database connection
const connectToDb = async (): Promise<void> => {
  console.log("Connecting to database...");
  await new Promise((resolve) => setTimeout(resolve, 20000)); // 20 seconds delay
  dbReady = true;
  console.log("Successfully connected to database");
};

// Start database connection on app startup
connectToDb();

// Routes
app.get("/", (req, res) => {
  console.log("Subscribe to Tamara's channel");
  res.json({ ok: true });
});

app.get("/health", (req, res) => {
  console.log("Health endpoint called");

  if (dbReady) {
    console.log("Database is ready!");
    res.json({ status: "ok" });
  } else {
    console.log("Database is not ready");
    res.status(500).json({ status: "starting" });
  }
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
