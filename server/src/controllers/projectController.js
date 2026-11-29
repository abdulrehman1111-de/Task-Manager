import projectModel from "../models/Project.js";
import mongoose from "mongoose";
import userModel from "../models/User.js";

export async function viewProjects(req, res) {
  try {
    const allProjects = await projectModel
      .find()
      .populate("assignedUsers", "-password");

    console.log("All projects fethced successfully!");
    res.status(200).json({
      message: "All projects fetched successfully!",
      status: "success",
      data: allProjects,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function createProjectController(req, res) {
  try {
    const { title, description } = req.body;
    if (!title) {
      console.log("Project title not provided!");
      res.status(400).json({
        message: "Project title not provided!",
        status: "failure",
      });
      return;
    }

    let assignedUsers = req.body.assignedUsers || [];
    if (assignedUsers instanceof Array === false) {
      console.error("Assigned users not given in the form of array!");
      res.status(400).json({
        message: "Assigned users not given in the form of array!",
        status: "failure",
      });
      return;
    }

    let flag = false;
    assignedUsers.forEach((id) => {
      if (!mongoose.Types.ObjectId.isValid(id)) {
        flag = true;
      }
    });

    if (flag === true) {
      console.error("Invalid user id!");
      res.status(400).json({
        message: "Invalid user id!",
        status: "failure",
      });
      return;
    }

    let distinctAssignedUsers = [...new Set(assignedUsers)];
    let foundUsers = await userModel.find({
      _id: { $in: distinctAssignedUsers },
    });

    if (foundUsers.length !== distinctAssignedUsers.length) {
      console.error("Assigned users and found users are not equal!");
      res.status(400).json({
        message: "Assigned users and found users are not equal!",
      });
      return;
    }

    for (let i = 0; i < foundUsers.length; i++) {
      if (foundUsers[i].role !== "User") {
        console.error("Admin cannot be assigned project!");
        res.status(400).json({
          message: "Admin cannot be assigned project!",
        });
        return;
      }
    }

    await projectModel.create({
      title: title,
      description: description,
      assignedUsers: distinctAssignedUsers,
    });

    console.log("Project created successfully!");
    res.status(201).json({
      message: "Project created successfully",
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

export async function updateProjectController(req, res) {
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

    const existingProject = await projectModel.findOne({ _id: id });
    if (!existingProject) {
      console.log("Project doesnot exist!");
      res.status(404).json({
        message: "Project not found!",
        status: "failure",
      });
      return;
    }

    let { title, description, assignedUsers } = req.body;
    if (
      title === undefined &&
      description === undefined &&
      assignedUsers === undefined
    ) {
      console.log("No editable fields given!");
      res.status(400).json({
        message: "No editable fields given!",
        status: "failure",
      });
      return;
    }

    const updates = {};
    if (assignedUsers !== undefined) {
      if (assignedUsers instanceof Array === false) {
        console.error("Assigned users not given in the form of array!");
        res.status(400).json({
          message: "Assigned users not given in the form of array!",
          status: "failure",
        });
        return;
      }

      let flag = false;
      assignedUsers.forEach((id) => {
        if (!mongoose.Types.ObjectId.isValid(id)) {
          flag = true;
        }
      });

      if (flag === true) {
        console.error("Invalid user id!");
        res.status(400).json({
          message: "Invalid user id!",
          status: "failure",
        });
        return;
      }

      let distinctAssignedUsers = [...new Set(assignedUsers)];
      let foundUsers = await userModel.find({
        _id: { $in: distinctAssignedUsers },
      });

      if (foundUsers.length !== distinctAssignedUsers.length) {
        console.error("Assigned users and found users are not equal!");
        res.status(400).json({
          message: "Assigned users and found users are not equal!",
        });
        return;
      }

      for (let i = 0; i < foundUsers.length; i++) {
        if (foundUsers[i].role !== "User") {
          console.error("Admin cannot be assigned project!");
          res.status(400).json({
            message: "Admin cannot be assigned project!",
          });
          return;
        }
      }

      updates.assignedUsers = distinctAssignedUsers;
    }

    if (title && title !== undefined) updates.title = title;
    if (description && description !== undefined) {
      updates.description = description;
    }

    const updatedProject = await projectModel.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true },
    );

    console.log("Project updated successfully!");
    res.status(200).json({
      message: "Project updated successfully",
      status: "success",
      project: updatedProject,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}

export async function deleteProjectController(req, res) {
  try {
    const { id } = req.params;

    if (!id || id.length === 0) {
      console.log("Required credentials not provided!");
      res.status(400).json({
        message: "Required credentials not provided!",
        status: "failure",
      });
      return;
    }

    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.log("Invalid project id!");
      res.status(400).json({
        message: "Invalid project id!",
        status: "failure",
      });
      return;
    }

    const existingProject = await projectModel.findOne({ _id: id });
    if (!existingProject) {
      console.log("Project doesnot exist!");
      res.status(404).json({
        message: "Project not found!",
        status: "failure",
      });
      return;
    }

    const deletedProject = await projectModel.findByIdAndDelete(id);
    if (!deletedProject) {
      console.error("Project not deleted!");
      res.status(500).json({
        message: "Project not deleted!",
        status: "failure",
      });
      return;
    }
    console.log("Project deleted successfully!");
    res.status(200).json({
      message: "Project deleted successfully",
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

export async function viewAssignedProjects(req, res) {
  try {
    const id = req.user.userId;

    if (!id || id.length === 0) {
      console.log("Required credentials not provided!");
      res.status(400).json({
        message: "Required credentials not provided!",
        status: "failure",
      });
      return;
    }

    const userProjects = await projectModel.find({assignedUsers: id});

    res.status(200).json({
      message: "User Assigned projects fetched!",
      status: "success",
      data: userProjects,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error!",
      status: "failure",
    });
  }
}
