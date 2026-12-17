import mongoose from "mongoose";
import taskModel from "../models/Task.js";
import projectModel from "../models/Project.js";
import commentModel from "../models/Comment.js";

export async function createCommentController(req, res) {
  try {
    const taskId = req.params.taskId;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      console.log("Invalid task id!");
      res.status(400).json({
        message: "Invalid task id!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findById(taskId);
    if (!existingTask) {
      console.log("Task does not exist!");
      res.status(404).json({
        message: "Task not found!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findById(existingTask.project);
    if (!existingProject) {
      console.log("Associated project does not exist!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    const userId = req.user.userId;
    const userRole = req.user.userRole;
    const assignedUsers = existingProject.assignedUsers;

    if (userRole === "User") {
      const isAssigned = assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    const content = req.body.content;
    if (
      content === undefined ||
      typeof content !== "string" ||
      content.trim().length === 0
    ) {
      console.error("Comment content is required!");
      res.status(400).json({
        message: "Comment content is required!",
        status: "failure",
      });
      return;
    }

    const { parentComment } = req.body;
    let existingParentComment = null;
    if (parentComment !== undefined) {
      if (!mongoose.Types.ObjectId.isValid(parentComment)) {
        console.error("Invalid parent comment id!");
        res.status(400).json({
          message: "Invalid parent comment id!",
          status: "failure",
        });
        return;
      }

      existingParentComment = await commentModel.findById(parentComment);

      if (!existingParentComment) {
        console.error("Parent comment not found!");
        res.status(404).json({
          message: "Parent comment not found!",
          status: "failure",
        });
        return;
      }

      if (String(existingParentComment.task) !== String(taskId)) {
        console.error("Parent comment belongs to a different task!");
        res.status(400).json({
          message: "Parent comment belongs to a different task!",
          status: "failure",
        });
        return;
      }

      if (existingParentComment.parentComment) {
        console.error("Nested replies are not allowed!");
        res.status(400).json({
          message: "Nested replies are not allowed!",
          status: "failure",
        });
        return;
      }
    }

    const createdComment = await commentModel.create({
      content: content,
      task: taskId,
      author: userId,
      parentComment: existingParentComment?._id || undefined,
    });

    console.log("Comment created successfully!");
    res.status(201).json({
      message: "Comment created successfully!",
      status: "success",
      data: createdComment,
    });
    return;
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function viewCommentsController(req, res) {
  try {
    const taskId = req.params.taskId;
    if (!mongoose.Types.ObjectId.isValid(taskId)) {
      console.log("Invalid task id!");
      res.status(400).json({
        message: "Invalid task id!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findById(taskId);
    if (!existingTask) {
      console.log("Task does not exist!");
      res.status(404).json({
        message: "Task not found!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findById(existingTask.project);
    if (!existingProject) {
      console.log("Associated project does not exist!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    const userId = req.user.userId;
    const userRole = req.user.userRole;
    const assignedUsers = existingProject.assignedUsers;

    if (userRole === "User") {
      const isAssigned = assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }
    }

    const comments = await commentModel
      .find({ task: taskId })
      .sort({ createdAt: 1 });

    console.log("All comments fetched successfully!");
    res.status(200).json({
      message: "All comments fetched successfully!",
      status: "success",
      data: comments,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function updateCommentController(req, res) {
  try {
    const commentId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      console.log("Invalid comment id!");
      res.status(400).json({
        message: "Invalid comment id!",
        status: "failure",
      });
      return;
    }

    const existingComment = await commentModel.findById(commentId);
    if (!existingComment) {
      console.log("Comment does not exist!");
      res.status(404).json({
        message: "Comment not found!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findById(existingComment.task);
    if (!existingTask) {
      console.log("Associated task does not exist!");
      res.status(404).json({
        message: "Associated task not found!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findById(existingTask.project);
    if (!existingProject) {
      console.log("Associated project does not exist!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    const userId = req.user.userId;
    const userRole = req.user.userRole;
    const assignedUsers = existingProject.assignedUsers;

    if (userRole === "User") {
      const isAssigned = assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }

      if (String(existingComment.author) !== String(userId)) {
        console.error("Only author of the comment can edit!");
        res.status(403).json({
          message: "Only author of the comment can edit!",
          status: "failure",
        });
        return;
      }
    }

    const { content } = req.body;
    if (typeof content !== "string" || content.trim().length === 0) {
      console.error("Invalid comment!");
      res.status(400).json({
        message: "Invalid comment!",
        status: "failure",
      });
      return;
    }

    const updatedComment = await commentModel.findByIdAndUpdate(
      commentId,
      { $set: { content: content.trim() } },
      { new: true, runValidators: true },
    );

    console.log("Comment updated successfully!");
    res.status(200).json({
      message: "Comment updated successfully!",
      status: "success",
      data: updatedComment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function deleteCommentController(req, res) {
  try {
    const commentId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(commentId)) {
      console.log("Invalid comment id!");
      res.status(400).json({
        message: "Invalid comment id!",
        status: "failure",
      });
      return;
    }

    const existingComment = await commentModel.findById(commentId);
    if (!existingComment) {
      console.log("Comment does not exist!");
      res.status(404).json({
        message: "Comment not found!",
        status: "failure",
      });
      return;
    }

    const existingTask = await taskModel.findById(existingComment.task);
    if (!existingTask) {
      console.log("Associated task does not exist!");
      res.status(404).json({
        message: "Associated task not found!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findById(existingTask.project);
    if (!existingProject) {
      console.log("Associated project does not exist!");
      res.status(404).json({
        message: "Associated project not found!",
        status: "failure",
      });
      return;
    }

    const userId = req.user.userId;
    const userRole = req.user.userRole;
    const assignedUsers = existingProject.assignedUsers;

    if (userRole === "User") {
      const isAssigned = assignedUsers.map(String).includes(userId);
      if (!isAssigned) {
        console.error("Project is not assigned to the user!");
        res.status(403).json({
          message: "Project is not assigned to the user!",
          status: "failure",
        });
        return;
      }

      if(String(existingComment.author) !== String(userId)){
        console.log("Only author of the comment can delete!")
        res.status(403).json({
          message: "Only author of the comment can delete!",
          status: "failure",
        })
        return
      }
    }

    await commentModel.deleteMany({ parentComment: commentId });
    const deletedComment = await commentModel.findByIdAndDelete(commentId);
    console.log("Comment deleted successfully!");
    res.status(200).json({
      message: "Comment deleted successfully!",
      status: "success",
      deletedComment: deletedComment
    })

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}
