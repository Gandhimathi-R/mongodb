const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB connection
const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);
const dbName = "schoolDB";

async function connectDB() {
  await client.connect();
  console.log("✅ Connected to MongoDB");
  return client.db(dbName).collection("students");
}

// -------------------- CRUD APIs --------------------

// CREATE
app.post("/students", async (req, res) => {
  const students = await connectDB();
  const result = await students.insertOne(req.body);
  res.send(result);
});

// READ
app.get("/students", async (req, res) => {
  const students = await connectDB();
  const result = await students.find().toArray();
  res.send(result);
});

// UPDATE
app.put("/students/:rollNo", async (req, res) => {
  const students = await connectDB();
  const rollNo = parseInt(req.params.rollNo);
  const result = await students.updateOne(
    { rollNo },
    { $set: req.body }
  );
  res.send(result);
});

// DELETE
app.delete("/students/:rollNo", async (req, res) => {
  const students = await connectDB();
  const rollNo = parseInt(req.params.rollNo);
  const result = await students.deleteOne({ rollNo });
  res.send(result);
});

// AGGREGATION - Average Marks per Department
app.get("/students/avgMarks", async (req, res) => {
  const students = await connectDB();
  const result = await students.aggregate([
    { $group: { _id: "$department", avgMarks: { $avg: "$marks" } } }
  ]).toArray();
  res.send(result);
});

// Start server
app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
