import type {Request, Response} from "express"
import { UpdateTask } from "./UpdateTasksUseCase.ts"


export class UpdateTaskController{
    async handle(req: Request, res: Response){
        const {originalTitle, newTitle, description}= req.body

        const updateTask= new UpdateTask()

        const result= await updateTask.execute({originalTitle, newTitle, description})

        return res.status(201).json(result)
    }
}