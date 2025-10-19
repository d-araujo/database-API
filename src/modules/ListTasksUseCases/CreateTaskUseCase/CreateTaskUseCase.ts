import { AppError } from "../../../errors/Errors.ts";
import { prisma } from "../../../prisma/client.ts";
import type { ListTasksDTO } from "../../ListTaskDTO/ListTasksDTO.ts";
import type {Tasks} from "@prisma/client"




export class CreateTaskUseCase {
    async execute({title,description}: ListTasksDTO):Promise<Tasks> {
        const taskAlreadyexist = await prisma.tasks.findUnique({
            where: {
                title
            }
        })
        if(taskAlreadyexist){
        throw new AppError("Task already exist")
    }
        const task= await prisma.tasks.create({
            data:{
                title,
                description
            }
        })

        return task

 }

}