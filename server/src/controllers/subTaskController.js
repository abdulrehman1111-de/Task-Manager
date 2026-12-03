import mongoose from "mongoose";
import taskModel from "../models/Task.js";
import userModel from "../models/User.js";
import projectModel from "../models/Project.js";

export async function viewSubTaskController(req, res) {
  try {
    const taskId = req.params.taskId;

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

    const subTasks = await taskModel.find({ parentTask: taskId });

    console.log("Subtasks fetched successfully!");
    res.status(200).json({
      message: "Subtasks fetched successfully!",
      status: "success",
      data: subTasks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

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

    if (
      status === null ||
      (status !== undefined && status !== "Pending" && status !== "In Progress")
    ) {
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

export async function updateSubTaskController(req, res) {
  try {
    const subTaskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(subTaskId)) {
      console.log("Invalid subtask id!");
      res.status(400).json({
        message: "Invalid subtask id!",
        status: "failure",
      });
      return;
    }

    const existingSubTask = await taskModel.findById(subTaskId);
    if (!existingSubTask) {
      console.log("Subtask doesnot exist!");
      res.status(404).json({
        message: "Subtask not found!",
        status: "failure",
      });
      return;
    }

    if (!existingSubTask.parentTask) {
      console.error("The provided task is not a subtask!");
      res.status(400).json({
        message: "The provided task is not a subtask!",
        status: "failure",
      });
      return;
    }

    const parentTask = await taskModel.findById(existingSubTask.parentTask);
    if (!parentTask) {
      console.error("Parent task not found!");
      res.status(404).json({
        message: "Parent task not found!",
        status: "failure",
      });
      return;
    }

    const associatedProjectId = parentTask.project;
    if (!associatedProjectId) {
      console.error("Associated project id doesnot exist!");
      res.status(400).json({
        message: "Associated project id doesnot exist!",
        status: "failure",
      });
      return;
    }

    if (String(existingSubTask.project) !== String(parentTask.project)) {
      console.error("Subtask's parent project doesnot match parent project!");
      res.status(400).json({
        message: "Subtask's parent project doesnot match parent project!",
        status: "failure",
      });
      return;
    }

    const userRole = req.user.userRole;
    const userId = req.user.userId;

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

    const { title, description, assignedUser, status } = req.body;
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
    if (title !== undefined) {
      if (!title || typeof title !== "string" || title.trim().length === 0) {
        console.error("Required credentials not provided!");
        res.status(400).json({
          message: "Required credentials not provided!",
          status: "failure",
        });
        return;
      }
      updates.title = title;
    }
    if (description !== undefined) {
      updates.description = description;
    }

    if (assignedUser === undefined) {
    } else if (assignedUser === null) {
      updates.assignedUser = null;
    } else {
      if (
        typeof assignedUser !== "string" ||
        !mongoose.Types.ObjectId.isValid(assignedUser)
      ) {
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

      const isAssigned = existingProject.assignedUsers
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

    if (
      status === null ||
      (status !== undefined && status !== "Pending" && status !== "In Progress")
    ) {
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

    const updatedSubTask = await taskModel.findByIdAndUpdate(
      subTaskId,
      { $set: updates },
      { new: true, runValidators: true },
    );

    console.log("Subtask updated successfully!");
    res.status(200).json({
      message: "Subtask updated successfully",
      status: "success",
      task: updatedSubTask,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function deleteSubTaskController(req, res) {
  try {
    const subTaskId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(subTaskId)) {
      console.log("Invalid subtask id!");
      res.status(400).json({
        message: "Invalid subtask id!",
        status: "failure",
      });
      return;
    }

    const existingSubTask = await taskModel.findOne({ _id: subTaskId });
    if (!existingSubTask) {
      console.log("Subtask doesnot exist!");
      res.status(404).json({
        message: "Subtask not found!",
        status: "failure",
      });
      return;
    }

    if (!existingSubTask.parentTask) {
      console.error("The provided task is not a subtask!");
      res.status(400).json({
        message: "The provided task is not a subtask!",
        status: "failure",
      });
      return;
    }

    const parentTask = await taskModel.findById(existingSubTask.parentTask);
    if (!parentTask) {
      console.error("Parent task not found!");
      res.status(404).json({
        message: "Parent task not found!",
        status: "failure",
      });
      return;
    }

    const associatedProjectId = parentTask.project;
    if (!associatedProjectId) {
      console.error("Associated project id doesnot exist!");
      res.status(400).json({
        message: "Associated project id doesnot exist!",
        status: "failure",
      });
      return;
    }

    if (String(existingSubTask.project) !== String(parentTask.project)) {
      console.error("Subtask's parent project doesnot match parent project!");
      res.status(400).json({
        message: "Subtask's parent project doesnot match parent project!",
        status: "failure",
      });
      return;
    }

    const userRole = req.user.userRole;
    const userId = req.user.userId;

    const existingProject = await projectModel.findById(associatedProjectId);
    if (!existingProject) {
      console.log("Associated project doesnot exist!");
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

    const deletedSubTask = await taskModel.findByIdAndDelete(subTaskId);
    if (!deletedSubTask) {
      console.error("Subtask not deleted!");
      res.status(500).json({
        message: "Subtask not deleted!",
        status: "failure",
      });
      return;
    }

    console.log("Subtask deleted successfully!");
    res.status(200).json({
      message: "Subtask deleted successfully!",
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
