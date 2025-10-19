import type { Tasks } from "@prisma/client";
import { prisma } from "../../../prisma/client.ts";

export class GetAllTasks {
    async execute():Promise<{ title: string; description: string }[]>{
        const tasks= await prisma.tasks.findMany({
            orderBy: {
                createdAt: "asc"
            },

            select: {
                title:true,
                description:true
            }
        })

        return tasks
    }


}