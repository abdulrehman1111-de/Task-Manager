import mongoose from "mongoose";

const taskSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
    },
    assignedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    status: String,
    parentTask: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task"
    }
  },
  {
    timestamps: true,
  },
);

const taskModel = mongoose.model("Task", taskSchema);
export default taskModel;
