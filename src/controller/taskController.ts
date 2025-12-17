import { Request,Response } from "express";
import Task,{ITask} from "../models/Tasks";

export const getTasks=async (req:Request, res:Response<ITask[]>)=>{
    try {
        const tasks=await Task.find({})
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json([])
    }
}

export const createTask = async (req: Request<{}, {}, ITask>, res: Response<ITask | { message: string }>) => {
  const { title, description } = req.body; 

  if (!title) {
    return res.status(400).json({ message: 'Title is required' });
  }

  try {
    const newTask = await Task.create({ title, description });
    res.status(201).json(newTask); 
  } catch (error) {
    res.status(500).json({ message: 'Failed to create task' });
  }
};