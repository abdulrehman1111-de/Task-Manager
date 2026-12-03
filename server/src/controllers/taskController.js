import mongoose from "mongoose";
import taskModel from "../models/Task.js";
import projectModel from "../models/Project.js";
import userModel from "../models/User.js";

export async function viewTasksController(req, res) {
  try {
    const projectId = req.params.projectId;
    if (!projectId) {
      console.error("Project ID not found!");
      res.status(400).json({
        message: "Project ID not found!",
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

    const userRole = req.user.userRole;
    const userId = req.user.userId;

    if (userRole !== "User" && userRole !== "Admin") {
      console.error("Only Admin and relevant user allowed to view the task!");
      res.status(403).json({
        message: "Only Admin and relevant user allowed to view the task!",
        status: "failure",
      });
      return;
    }

    const project = await projectModel.findById(projectId);

    if (!project) {
      console.error("Project doesnot exist!");
      res.status(404).json({
        message: "Project not found!",
        status: "failure",
      });
      return;
    }

    if (userRole === "User") {
      const isAssigned = project.assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    const tasks = await taskModel.find({ project: projectId });

    console.log("Tasks fetched successfully!");
    res.status(200).json({
      message: "Tasks fetched successfully!",
      status: "success",
      data: tasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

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

    if (status === null || (status !== undefined && status !== "Pending" && status !== "In Progress")) {
      console.error("Invalid status defined!");
      res.status(400).json({
        message: "Invalid status defined!",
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
      status: status ?? "Pending",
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

export async function updateTaskController(req, res) {
  try {
    const id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log("Invalid task id!");
      res.status(400).json({
        message: "Invalid task id!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findOne({ _id: id });
    if (!existingTask) {
      console.log("Task doesnot exist!");
      res.status(404).json({
        message: "Task not found!",
        status: "failure",
      });
      return;
    }

    let { title, description, assignedUser, status } = req.body;
    if (
      title === undefined &&
      description === undefined &&
      assignedUser === undefined &&
      status === undefined
    ) {
      console.log("No editable fields given!");
      res.status(400).json({
        message: "No editable fields given!",
        status: "failure",
      });
      return;
    }

    const updates = {};
    const userRole = req.user.userRole;
    const userId = req.user.userId;
    const associatedProjectId = existingTask.project;

    const project = await projectModel.findById(associatedProjectId);
    if (!project) {
      console.error("Associated project not found!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    if (userRole === "User") {
      const isAssigned = project.assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    if (title !== undefined) updates.title = title;
    if (description !== undefined) {
      updates.description = description;
    }

    if (assignedUser === undefined) {
    } else if (assignedUser === null) {
      updates.assignedUser = null;
    } else {
      if (!mongoose.Types.ObjectId.isValid(assignedUser)) {
        console.log("Invalid assigned user id!");
        res.status(400).json({
          message: "Invalid assigned user id!",
          status: "failure",
        });
        return;
      }

      const extractedAssignedUser = await userModel.findById(assignedUser);

      if (!extractedAssignedUser) {
        console.error("Associated user not found!");
        res.status(404).json({
          message: "Associated user not found!",
          status: "failure",
        });
        return;
      }

      if (extractedAssignedUser.role !== "User") {
        console.error("Users only allowed for updation!");
        res.status(403).json({
          message: "Users only allowed for updation!",
          status: "failure",
        });
        return;
      }

      const isAssigned = project.assignedUsers
        .map(String)
        .includes(assignedUser);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }

      updates.assignedUser = assignedUser;
    }

    if (status === null || (status !== undefined && status !== "Pending" && status !== "In Progress")) {
      console.error("Invalid status defined!");
      res.status(400).json({
        message: "Invalid status defined!",
        status: "failure",
      });
      return;
    }

    if (status !== undefined) {
      updates.status = status;
    }

    const updatedTask = await taskModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    console.log("Task updated successfully!");
    res.status(200).json({
      message: "Task updated successfully",
      status: "success",
      task: updatedTask,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function deleteTaskController(req, res) {
  try {
    const taskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      console.log("Invalid task id!");
      res.status(400).json({
        message: "Invalid task id!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findOne({ _id: taskId });
    if (!existingTask) {
      console.log("Task doesnot exist!");
      res.status(404).json({
        message: "Task not found!",
        status: "failure",
      });
      return;
    }

    const userRole = req.user.userRole;
    const userId = req.user.userId;
    const associatedProjectId = existingTask.project;

    const project = await projectModel.findById(associatedProjectId);
    if (!project) {
      console.error("Associated project not found!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    if (userRole === "User") {
      const isAssigned = project.assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    await taskModel.deleteMany({ parentTask: taskId });
    const deletedTask = await taskModel.findByIdAndDelete(taskId);
    if (!deletedTask) {
      console.error("Task not deleted!");
      res.status(500).json({
        message: "Task not deleted!",
        status: "failure",
      });
      return;
    }

    console.log("Task deleted successfully!");
    res.status(200).json({
      message: "Task deleted successfully!",
      status: "success",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}
