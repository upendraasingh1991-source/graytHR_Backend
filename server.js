import express from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import appRouter from "./appRoutes.js";
import connectDB from "./config/db.js";

dotenv.config();
const app = express();

connectDB();
app.use(express.json());

// Add Helmet for secure HTTP headers
app.use(helmet());

// Restrict CORS to trusted origins
app.use(
  cors({
    origin: ["http://localhost:5173"], // replace with your frontend domain
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// Add rate limiting to prevent brute force attacks
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// Routes
app.use("/api/v1", appRouter);

// Load Swagger file
const swaggerDocument = YAML.load("./docs/swagger.yaml");

// Serve Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



