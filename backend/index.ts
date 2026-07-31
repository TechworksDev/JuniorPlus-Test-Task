import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { pool } from './db/pool.js';
import { notesRouter } from './modules/notes/router.js';
import { swaggerSpec } from './docs/swagger.js';
import { requestLogger } from './middleware/requestLogger.js';
import { errorHandler } from './middleware/errorHandler.js';

const port = process.env.PORT || 5001;

const app = express();

app.use(requestLogger);
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json('Сервер работает');
});

app.use('/api/v1/notes', notesRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandler);

async function startApp(): Promise<void> {
  try {
    await pool.query('SELECT 1');
    console.log('DB connected');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (e) {
    console.log(e);
  }
}

startApp();
