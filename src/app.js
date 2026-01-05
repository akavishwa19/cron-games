import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import {connectToDbHost} from './db/index.js';

const app=express();

app.use(express.json());
app.use(cors());

const port=process.env.PORT || 3001 ;

import expressRouter from './routes/api.route.js';
app.use('/api/v1' ,expressRouter );

app.listen(port,async ()=>{
    await connectToDbHost();
    console.log('server listens on http://localhost:'+port)
})