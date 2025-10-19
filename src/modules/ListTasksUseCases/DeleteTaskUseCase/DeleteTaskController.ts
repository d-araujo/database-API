import { DeleteTask } from "./DeleteTaskUsecase.ts"
import type {Request, Response} from "express"

export class DeleteTaskController {
    async handle(req:Request, res: Response){
        const {title}= req.body
        const deleteTask= new DeleteTask()

        await deleteTask.execute({title})

        return res.status(201).json('User deleted succesfully')

    }
}