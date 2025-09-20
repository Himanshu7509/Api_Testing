import express from 'express';
import cors from "cors"
import dbConnect from './utils/mongodb.js';
import {PORT} from "./config/config.js" 
import authRouter from './routes/auth.route.js';
import userFormRouter from './routes/userform.route.js';

const app = express()
app.use(cors());
app.use(express.json());

app.use('/auth', authRouter)

app.use('/post',userFormRouter )
app.use('/get',userFormRouter)
app.use('/put',userFormRouter)
app.use('/delete',userFormRouter)

app.listen(PORT, async () => {
    console.log(` API is running on http://localhost:${PORT}`);
    await dbConnect()
});

export default app;