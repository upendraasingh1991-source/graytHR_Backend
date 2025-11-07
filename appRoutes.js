import express from 'express';
import { login, profile, register } from './src/modules/employee/empolyeeAuth.js';
import { deleteUser, getAllUsers } from './src/modules/admin/adminEmployee.js';
import auth from './src/middleware/authMiddleware.js';
const appRouter = express.Router();

//common Routes
appRouter.post("/register", register);
appRouter.post("/login", login);
appRouter.get("/profile", auth(["employee", "admin"]), profile);

//  empoyee Routes
// appRouter.use("/employee/", userRoutes);

// admin Routes
// appRouter.use("/admin/", adminRoutes);
appRouter.get("/users", getAllUsers);
appRouter.delete("/users/:id", auth(["admin"]), deleteUser);

export default appRouter ;