import { AppError } from "../../../errors/Errors.ts";
import { prisma } from "../../../prisma/client.ts";

export class DeleteTask {
    async execute({title}: {title: string}): Promise<void> {
        const task= prisma.tasks.findUnique({
            where: {
                title
            }
        })
    
        if(!task){
            throw new AppError("This task doesn't exist")
        }

        await prisma.tasks.delete({
            where: {
                title: title
            }
        }) 

    }

    
}