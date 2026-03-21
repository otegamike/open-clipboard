import express from 'express';
import cors from 'cors';
import { connectToDb } from './middleware/connectToDb.js';
import { globalErrorHandler } from './middleware/errorHandler.js';

// routes
import clipboardRoutes from './routes/clipboard.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use(connectToDb);

app.use('/api/clipboard', clipboardRoutes);

app.get("/api/hello", (req, res) => {
    res.send("Hello World!");
});

app.use(globalErrorHandler);

export default app;

