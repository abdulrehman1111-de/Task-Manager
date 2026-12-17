import mongoose from "mongoose";
import userModel from "../models/User.js";
import bcrypt from "bcrypt";
import projectModel from "../models/Project.js";
import taskModel from "../models/Task.js";
import commentModel from "../models/Comment.js";

export async function userController(req, res) {
  try {
    const allUsers = await userModel.find().select("-password");

    res.status(200).json({
      message: "All users successfully retrieved!",
      status: "success",
      users: allUsers,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error",
    });
    return;
  }
}

export async function createUserController(req, res) {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      console.log("Required credentials not provided!");
      res.status(400).json({
        message: "Required credentials not provided!",
        status: "failure",
      });
      return;
    }

    const findDuplicateUser = await userModel.findOne({ email: email });
    if (findDuplicateUser) {
      console.log("Duplicate email found!");
      res.status(409).json({
        message: "Duplicate email found!",
        status: "failure",
      });
      return;
    }

    const userPassword = await bcrypt.hash(password, 12);
    await userModel.create({
      name: name,
      email: email,
      password: userPassword,
      role: "User",
    });
    console.log("User created successfully!");
    res.status(201).json({
      message: "User created successfully",
      status: "success",
    });
  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      res.status(409).json({
        message: "Duplicate email or user",
        status: "failure",
      });
      return;
    }

    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function updateUserController(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log("Invalid user id!");
      res.status(400).json({
        message: "Invalid user id!",
        status: "failure",
      });
      return;
    }

    const existingUser = await userModel.findOne({ _id: id });
    if (!existingUser) {
      console.log("User doesnot exist!");
      res.status(404).json({
        message: "User not found!",
        status: "failure",
      });
      return;
    }

    let { name, email, password } = req.body;
    if (!name && !email && !password) {
      console.log("No editable fields given!");
      res.status(400).json({
        message: "No editable fields given!",
        status: "failure",
      });
      return;
    }

    if (email && email.length != 0) {
      const findDuplicateUser = await userModel.findOne({
        email: email,
        _id: { $ne: id },
      });
      if (findDuplicateUser) {
        console.log("Duplicate email found!");
        res.status(409).json({
          message: "Duplicate email found!",
          status: "failure",
        });
        return;
      }
    }

    if (password && password.length != 0) {
      const userPassword = await bcrypt.hash(password, 12);
      password = userPassword;
    }

    const updates = {};
    if (name && name.length != 0) updates.name = name;
    if (email && email.length != 0) updates.email = email;
    if (password && password.length != 0) updates.password = password;

    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    console.log("User updated successfully!");
    res.status(200).json({
      message: "User updated successfully",
      status: "success",
      user: await userModel.findOne({ _id: id }).select("-password"),
    });
  } catch (error) {
    console.error(error);

    if (error.code === 11000) {
      res.status(409).json({
        message: "Duplicate email or user",
        status: "failure",
      });
      return;
    }

    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function deleteUserController(req, res) {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid user id!",
        status: "failure",
      });
    }

    if (req.user.userId === id) {
      res.status(403).json({
        message: "You cannot delete your own account!",
        status: "failure",
      });
      return;
    }

    const existingUser = await userModel.findById(id);

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found!",
        status: "failure",
      });
    }

    const authoredComments = await commentModel
      .find({ author: id })
      .select("_id");

    const authoredCommentIds = authoredComments.map((comment) => comment._id);

    if (authoredCommentIds.length > 0) {
      await commentModel.deleteMany({
        parentComment: { $in: authoredCommentIds },
      });
    }

    await commentModel.deleteMany({ author: id });

    await projectModel.updateMany(
      { assignedUsers: id },
      { $pull: { assignedUsers: id } },
    );

    await taskModel.updateMany(
      { assignedUser: id },
      { $unset: { assignedUser: "" } },
    );

    await userModel.findByIdAndDelete(id);

    return res.status(200).json({
      message: "User and associated records deleted successfully!",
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

export async function getMyProfileController(req, res) {
  try {
    const userId = req.user.userId;

    const user = await userModel.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found!",
        status: "failure",
      });
    }

    console.log("Profile fetched successfully!");
    res.status(200).json({
      message: "Profile fetched successfully!",
      status: "success",
      profile: user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function updateMyProfileController(req, res) {
  try {
    const userId = req.user.userId;
    let { name, email, password } = req.body ?? {};

    if (name === undefined && email === undefined && password === undefined) {
      return res.status(400).json({
        message: "No editable fields given!",
        status: "failure",
      });
    }

    const updates = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          message: "Name must be a non-empty string!",
          status: "failure",
        });
      }

      updates.name = name.trim();
    }

    if (email !== undefined) {
      if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
          message: "Email must be a non-empty string!",
          status: "failure",
        });
      }

      email = email.trim();

      const duplicateUser = await userModel.findOne({
        email,
        _id: { $ne: userId },
      });
      if (duplicateUser) {
        return res.status(409).json({
          message: "Email already exists!",
          status: "failure",
        });
      }

      updates.email = email;
    }

    if (password !== undefined) {
      if (typeof password !== "string" || !password.trim()) {
        return res.status(400).json({
          message: "Password must be a non-empty string!",
          status: "failure",
        });
      }

      updates.password = await bcrypt.hash(password, 12);
    }

    const updatedUser = await userModel
      .findByIdAndUpdate(
        userId,
        { $set: updates },
        { new: true, runValidators: true },
      )
      .select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found!",
        status: "failure",
      });
    }

    console.log("Profile updated successfully!");
    res.status(200).json({
      message: "Profile updated successfully!",
      status: "success",
      profile: updatedUser,
    });
  } catch (error) {
    console.log(error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists!",
        status: "failure",
      });
    }

    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}
