import mongoose from "mongoose";
import taskModel from "../models/Task.js";
import userModel from "../models/User.js";
import projectModel from "../models/Project.js";

export async function createSubTaskController(req, res) {
  try {
    const taskId = req.params.taskId;
    const { title, description, assignedUser, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      console.log("Invalid taskId id!");
      res.status(400).json({
        message: "Invalid taskId id!",
        status: "failure",
      });
      return;
    }

    const parentTask = await taskModel.findById(taskId);
    if (!parentTask) {
      console.log("Parent task doesnot exist!");
      res.status(404).json({
        message: "Parent task not found!",
        status: "failure",
      });
      return;
    }

    if (parentTask.parentTask) {
      console.error("Subtasks cannot have their subtasks!");
      res.status(400).json({
        message: "Subtasks cannot have their subtasks!",
        status: "failure",
      });
      return;
    }

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      console.error("Required credentials not provided!");
      res.status(400).json({
        message: "Required credentials not provided!",
        status: "failure",
      });
      return;
    }

    const userRole = req.user.userRole;
    const userId = req.user.userId;
    const associatedProjectId = parentTask.project;

    if (!associatedProjectId) {
      console.error("Associated project id doesnot exist!");
      res.status(400).json({
        message: "Associated project id doesnot exist!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findById(associatedProjectId);
    if (!existingProject) {
      console.log("Associate project doesnot exist!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    if (userRole === "User") {
      const isAssigned = existingProject.assignedUsers
        .map(String)
        .includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    if (assignedUser !== undefined && assignedUser !== null) {
      if (!mongoose.Types.ObjectId.isValid(assignedUser)) {
        console.log("Invalid user id!");
        res.status(400).json({
          message: "Invalid user id!",
          status: "failure",
        });
        return;
      }

      const existingUser = await userModel.findOne({ _id: assignedUser });
      if (!existingUser) {
        console.log("User doesnot exist!");
        res.status(404).json({
          message: "User not found!",
          status: "failure",
        });
        return;
      }

      const role = existingUser.role;

      if (role !== "User") {
        console.error("Only users are allowed for task creation!");
        res.status(403).json({
          message: "Only users are allowed for task creation!",
          status: "failure",
        });
        return;
      }

      const userBelongingStatus = existingProject.assignedUsers
        .map(String)
        .includes(assignedUser);

      if (!userBelongingStatus) {
        console.error("User is not assigned to this project!");
        res.status(403).json({
          message: "User is not assigned to this project!",
          status: "failure",
        });
        return;
      }
    }

    if (status === null || (status !== undefined && status !== "Pending" && status !== "In Progress")) {
      console.error("Invalid status defined!");
      res.status(400).json({
        message: "Invalid status defined!",
        status: "failure",
      });
      return;
    }

    const createdSubTask = await taskModel.create({
      title: title,
      description: description,
      project: associatedProjectId,
      assignedUser: assignedUser,
      status: status ?? "Pending",
      parentTask: parentTask._id,
    });
    console.log("Subtask created successfully!");
    res.status(201).json({
      message: "Subtask created successfully!",
      status: "success",
      data: createdSubTask,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}
