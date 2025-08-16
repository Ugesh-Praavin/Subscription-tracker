import express from 'express';
import cookieParser from 'cookie-parser';
import {PORT} from './config/env.js';
import userRouter from './routes/users.routes.js';
import subscriptionRouter from './routes/subscription.routes.js';
import authRouter from './routes/auth.routes.js';
import connectToDatabase from './database/mongodb.js';
import errorMiddleware from './Middleware/error.middleware.js';
import arcjetMiddleware from "./Middleware/arcjet.middleware.js";
import cors from 'cors';

const app = express();

app.use(cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,               // allow cookies & credentials
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// In-built middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(cookieParser());
app.use(arcjetMiddleware);

// Api routes
app.use('/api/v1/auth',authRouter);
app.use('/api/v1/users',userRouter);
app.use('/api/v1/subscriptions',subscriptionRouter);

// Defined middleware
app.use(errorMiddleware);


app.get('/', (req, res) => {
    res.send('Welcome to Subscription Hacker API');
})

app.listen(PORT, async () => {
    console.log(`Subscription Hacker API is running on http://localhost:${PORT}`);

   await connectToDatabase();
})

export default app;