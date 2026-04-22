import express, { Application, Request, Response, NextFunction } from 'express';
import routes from './routes';


const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// taruh setelah middleware, sebelum 404 handler
app.use('/api', routes);
// Health check
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
});

// 404 handler
app.use((req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal server error' });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.message);
    res.status(500).json({ message: err.message });
});

export default app;