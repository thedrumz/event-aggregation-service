import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import routes from './routes/index.js';
import {
  errorHandler,
  errorStatusHandler,
  notFoundHandler,
  serverErrorHandler,
  zodErrorHandler
} from './error/handlers.js';

const app = express();

app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.use(routes);

app.use(notFoundHandler);
app.use(zodErrorHandler);
app.use(serverErrorHandler);
app.use(errorStatusHandler);
app.use(errorHandler);

export default app;
