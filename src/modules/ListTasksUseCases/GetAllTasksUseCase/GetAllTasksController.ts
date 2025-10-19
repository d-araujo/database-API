import type {Request, Response} from "express"
import { GetAllTasks } from "./GetAllTasksUseCase.ts"

export class GetAllTasksController {
    async handle(req: Request, res: Response){
        const getAllTasks= new GetAllTasks()

        const result= await getAllTasks.execute()

        return res.status(201).json(result)

    }
}