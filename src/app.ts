import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Mount Module Routes here
// import exampleRoutes from "./modules/example/routes/example.routes";
// app.use("/api/example", exampleRoutes);

export default app;
