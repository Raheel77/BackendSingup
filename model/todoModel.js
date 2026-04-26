import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  completed: {
    type: Boolean,
    default: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "signupusers", // match your signup model collection name
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("todos", todoSchema);
