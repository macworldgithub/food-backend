import express from 'express';
import routes from './routes';
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";
import reviewRoutes from './routes/review/review.routes';
const app = express();

app.use(express.json());
app.use('/api', routes);
app.use("/api/reviews", reviewRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
export default app;
