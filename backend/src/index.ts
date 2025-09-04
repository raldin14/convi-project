import env from 'dotenv';
env.config();
//import libraries
import express, { json } from "express";
import cors from 'cors';
import path from 'path';
//import directories
import {auth} from './middleware/Auth';
import { errorHandler, routerNotFoundHandler } from './middleware/ErrorHandler';
import connectDB from "./config/db";
import propertyRoutes from './routes/propertyRoutes';
import userRoutes  from './routes/userRoutes';
import aiRoutes from './routes/aiRoutes';

const app = express();
connectDB();

app.use(cors());
app.use('/images', express.static(path.join(__dirname, 'assets/images')));

app.use(json());
const PORT = process.env.PORT;

app.use('/users',userRoutes);
app.use('/properties',auth,propertyRoutes);
app.use('/ai',auth,aiRoutes);

app.use(routerNotFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Final project running at port ${PORT}`);
});