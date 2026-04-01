import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import Todo from "./models/Todo.js";

dotenv.config();

const app = express();

// ================= CORS ديناميكي =================
// يسمح لأي origin من React أو أي بورت محلي
app.use(cors({
  origin: (origin, callback) => {
    // السماح بالطلبات من localhost فقط (تغيير حسب الحاجة)
    if (!origin || origin.startsWith("http://localhost")) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET","POST","PUT","PATCH","DELETE"],
  credentials: true
}));

app.use(express.json());

// ================= اتصال MongoDB =================
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Connection Error:", err));

// ================= Routes =================

// GET جميع المهام
app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST إضافة مهمة جديدة
app.post("/todos", async (req, res) => {
  try {
    const newTodo = await Todo.create({
      name: req.body.name,
      Details: req.body.Details,
      isCompleted: req.body.isCompleted || false
    });
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ message: "Failed to add todo" });
  }
});

// DELETE حذف مهمة
app.delete("/todos/:id", async (req, res) => {
  try {
    const deleted = await Todo.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete todo" });
  }
});

// PUT تعديل مهمة
app.put("/todos/:id", async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to update todo" });
  }
});

// PATCH لتغيير حالة الانجاز
app.patch("/todos/:id", async (req, res) => {
  try {
    const updated = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Todo not found" });
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: "Failed to toggle todo status" });
  }
});

// ================= تشغيل السيرفر =================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});