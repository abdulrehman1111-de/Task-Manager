import { createProjectController, deleteProjectController, updateProjectController, viewAssignedProjects, viewProjects } from "../controllers/projectController.js";
import { Router } from "express";
import { authenticateUser } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/authorizationMiddleware.js";
import { createTaskController } from "../controllers/taskController.js";

const projectRouter = Router()
projectRouter.get("/", authenticateUser, authorizeRoles(["Admin"]), viewProjects)
projectRouter.post("/", authenticateUser, authorizeRoles(["Admin"]), createProjectController)
projectRouter.patch("/:id", authenticateUser, authorizeRoles(["Admin"]), updateProjectController)
projectRouter.delete("/:id", authenticateUser, authorizeRoles(["Admin"]), deleteProjectController)
projectRouter.get("/assignedProjects", authenticateUser, authorizeRoles(["User"]), viewAssignedProjects)

projectRouter.post("/:projectId/tasks", authenticateUser, authorizeRoles(["Admin", "User"]), createTaskController)

export default projectRouter