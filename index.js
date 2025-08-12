import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { config } from './config.js';
import purchaseRoute from './routes/purchase.js';
import matchRoute from './routes/match.js';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(config.mongoURI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use('/purchase', purchaseRoute);
app.use('/match', matchRoute);

app.listen(config.port, () => console.log(`Server running on port ${config.port}`));
