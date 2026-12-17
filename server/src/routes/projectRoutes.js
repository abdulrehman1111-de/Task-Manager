import { createProjectController, deleteProjectController, updateProjectController, viewAssignedProjects, viewProjects } from "../controllers/projectController.js";
import { Router } from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizationMiddleware.js";
import { viewTasksController, createTaskController, updateTaskController, deleteTaskController } from "../controllers/taskController.js";
import { createSubTaskController, viewSubTaskController, updateSubTaskController, deleteSubTaskController } from "../controllers/subTaskController.js";
import { createCommentController, deleteCommentController, updateCommentController, viewCommentsController } from "../controllers/commentController.js";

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

projectRouter.get("/tasks/:taskId/subtasks", authenticateUser, authorizeRoles(["Admin", "User"]), viewSubTaskController)
projectRouter.post("/tasks/:taskId/subtasks", authenticateUser, authorizeRoles(["Admin", "User"]), createSubTaskController)
projectRouter.patch("/tasks/subtasks/:id", authenticateUser, authorizeRoles(["Admin", "User"]), updateSubTaskController)
projectRouter.delete("/tasks/subtasks/:id", authenticateUser, authorizeRoles(["Admin", "User"]), deleteSubTaskController)

projectRouter.get("/tasks/:taskId/comments", authenticateUser, authorizeRoles(["Admin", "User"]), viewCommentsController)
projectRouter.post("/tasks/:taskId/comments", authenticateUser, authorizeRoles(["Admin", "User"]), createCommentController)
projectRouter.patch("/tasks/comments/:id", authenticateUser, authorizeRoles(["Admin", "User"]), updateCommentController)
projectRouter.delete( "/tasks/comments/:id", authenticateUser, authorizeRoles(["Admin", "User"]), deleteCommentController)

export default projectRouter

