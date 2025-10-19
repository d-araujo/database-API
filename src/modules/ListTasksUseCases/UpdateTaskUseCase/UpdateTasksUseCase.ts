import type { Tasks } from "@prisma/client";
import type { ListTasksDTO } from "../../ListTaskDTO/ListTasksDTO.ts";
import { prisma } from "../../../prisma/client.ts";
import { AppError } from "../../../errors/Errors.ts";
import { timeLog } from "console";

export class UpdateTask{
    async execute({originalTitle, newTitle, description}: {originalTitle:string, newTitle:string, description:string}): Promise<Tasks>{
        const task= prisma.tasks.findUnique({
            where:{
                title:originalTitle
            }
        })

        if(!task){
            throw new AppError("This task doesn't exist")
        }

        const result= await prisma.tasks.update({
            where:{
                title: originalTitle
            },

            data:{
                title: newTitle,
                description: description
            }
        })

        return result
    
}

}