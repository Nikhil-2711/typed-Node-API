import mongoose from 'mongoose';

const MONGODB_URI=process.env.MONGODB_URI

if (!MONGODB_URI){
    throw new Error('Database url not defined in the environment.')
}

export const connectDB=async ()=>{
    try {
        const conn=await mongoose.connect(MONGODB_URI)
        console.log('Database connected');
        
    } catch (error) {
        console.log(`Error :${error}`);
        process.exit(1)
    }
}