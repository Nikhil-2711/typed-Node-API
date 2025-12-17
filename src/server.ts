import express,{Express} from 'express'
import dotenv from 'dotenv'
import { connectDB } from './db'
import taskRoutes from './routes/taskRoutes'

dotenv.config();

const app : Express=express();
const port = process.env.PORT || 5000;

connectDB()

app.use(express.json())
app.use('/api/tasks',taskRoutes)

app.get('/',(req,res)=>{
    res.send('API is running')
})

app.listen(port,()=>console.log(`Server running on port : ${port}`))