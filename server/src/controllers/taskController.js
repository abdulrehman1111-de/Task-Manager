import mongoose from "mongoose";
import taskModel from "../models/Task.js";
import projectModel from "../models/Project.js";
import userModel from "../models/User.js";

export async function createTaskController(req, res) {
  try {
    const projectId = req.params.projectId;
    const userId = req.user.userId;
    const requesterRole = req.user.userRole;
    const { title, description, assignedUser, status } = req.body;

    if (!title) {
      console.error("Title not provided!");
      res.status(400).json({
        message: "Title not provided!",
        status: "failure",
      });
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      console.error("Invalid project id!");
      res.status(400).json({
        message: "Invalid project id!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findOne({ _id: projectId });
    if (!existingProject) {
      console.error("Project doesnot exist!");
      res.status(404).json({
        message: "Project not found!",
        status: "failure",
      });
      return;
    }

    const userPermittedStatus = existingProject.assignedUsers
      .map(String)
      .includes(userId);

    if (requesterRole !== "Admin" && !userPermittedStatus) {
      console.error("No authorization to create the task!");
      res.status(403).json({
        message: "No authorization to create the task!",
        status: "failure",
      });
      return;
    }

    if (assignedUser) {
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

    await taskModel.create({
      title: title,
      description: description,
      project: projectId,
      assignedUser: assignedUser,
      status: status,
    });

    console.log("Task created successfully!");
    res.status(201).json({
      message: "Task created successfully!",
      status: "success",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function updateTaskController(req, res){
    
}
