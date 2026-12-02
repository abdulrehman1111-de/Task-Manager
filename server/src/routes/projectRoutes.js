import { createProjectController, deleteProjectController, updateProjectController, viewAssignedProjects, viewProjects } from "../controllers/projectController.js";
import { Router } from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizationMiddleware.js";
import { viewTasksController, createTaskController, updateTaskController, deleteTaskController } from "../controllers/taskController.js";
import { createSubTaskController } from "../controllers/subTaskController.js";

const projectRouter = Router()
projectRouter.get("/", authenticateUser, authorizeRoles(["Admin"]), viewProjects)
projectRouter.post("/", authenticateUser, authorizeRoles(["Admin"]), createProjectController)
projectRouter.patch("/:id", authenticateUser, authorizeRoles(["Admin"]), updateProjectController)
projectRouter.delete("/:id", authenticateUser, authorizeRoles(["Admin"]), deleteProjectController)
projectRouter.get("/assignedProjects", authenticateUser, authorizeRoles(["User"]), viewAssignedProjects)

projectRouter.get("/:projectId/tasks", authenticateUser, authorizeRoles(["Admin", "User"]), viewTasksController)
projectRouter.post("/:projectId/tasks", authenticateUser, authorizeRoles(["Admin", "User"]), createTaskController)
projectRouter.patch("/tasks/:id", authenticateUser, authorizeRoles(["Admin", "User"]), updateTaskController)
projectRouter.delete("/tasks/:id", authenticateUser, authorizeRoles(["Admin", "User"]), deleteTaskController)

projectRouter.post("/tasks/:taskId/subtasks", authenticateUser, authorizeRoles(["Admin", "User"]), createSubTaskController)
export default projectRouter