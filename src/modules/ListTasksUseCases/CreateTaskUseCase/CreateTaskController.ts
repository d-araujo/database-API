import type {Request, Response} from "express"
import { CreateTaskUseCase } from "./CreateTaskUseCase.ts";

export class CreateTaskController {
    async handle(req: Request, res: Response){
        const {title, description}= req.body;

        const createTaskUseCase = new CreateTaskUseCase()

        const result= await createTaskUseCase.execute({title,description})

        return res.status(201).json(result)
    }
}