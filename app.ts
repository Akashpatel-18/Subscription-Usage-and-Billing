import express from "express";
import dotenv from "dotenv";
import userRoutes from "./src/routes/user.route";
import planRoutes from "./src/routes/plan.route";
import subscriptionRoutes from "./src/routes/subscription.route";
import usageRoutes from "./src/routes/usage.route";

const app = express();

dotenv.config();

app.use(express.json());

app.use("/users", userRoutes);
app.use("/plans", planRoutes);
app.use("/subsscriptions", subscriptionRoutes);
app.use("/usage", usageRoutes);

app.listen(process.env.PORT, () =>
  console.log(`server running on port ${process.env.PORT}`)
);

export default app;
