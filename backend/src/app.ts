import express from 'express';
import routes from './routes';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';
import reviewRoutes from './routes/review/review.routes';
import analysisRoutes from './routes/analysis/analysis.routes';
import documentRoutes from './routes/upload/upload.routes';
import approvalRoutes from './routes/approval/approval.routes';
const app = express();

app.use(express.json());
app.use('/api', routes);
app.use('/api', reviewRoutes);
app.use('/api', analysisRoutes);
app.use('/api', documentRoutes);
app.use('/api', approvalRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
export default app;
