const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection string
const url = "mongodb://127.0.0.1:27017";   // Local MongoDB
const client = new MongoClient(url);
const dbName = "schoolDB";

let students; // collection variable

async function startServer() {
  try {
    await client.connect(); // connect to MongoDB
    console.log("✅ Connected to MongoDB");

    const db = client.db(dbName);
    students = db.collection("students");

    // Start Express only after DB connection
    app.listen(5000, () => console.log("🚀 Backend running on http://localhost:5000"));
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err);
  }
}
startServer();

// ------------ Routes ----------------

// CREATE
app.post("/students", async (req, res) => {
  const result = await students.insertOne(req.body);
  res.send(result);
});

// READ
app.get("/students", async (req, res) => {
  const result = await students.find().toArray();
  res.send(result);
});

// AGGREGATION
app.get("/students/avgMarks", async (req, res) => {
  const result = await students.aggregate([
    { $group: { _id: "$department", avgMarks: { $avg: "$marks" } } }
  ]).toArray();
  res.send(result);
});
b