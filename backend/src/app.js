import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import projectRoutes from "./routes/project.routes.js";
import taskRoutes from "./routes/task.routes.js";
import projectMemberRoutes from "./routes/projectMember.routes.js";
import activityLogRoutes from "./routes/activityLog.routes.js";
import attachmentRoutes from "./routes/attachment.routes.js";
import notificationRoutes from "./routes/notification.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

app.use("/api/project-members", projectMemberRoutes);
app.use("/api/activity-logs", activityLogRoutes);
app.use("/api/attachments", attachmentRoutes);
app.use("/api/notifications", notificationRoutes);

app.use("/uploads", express.static("uploads"));
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Running",
  });
});

app.use(errorHandler);

export default app;
