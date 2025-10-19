import { Router } from "express";
import { CreateTaskController } from "../modules/ListTasksUseCases/CreateTaskUseCase/CreateTaskController.ts";
import { GetAllTasksController } from "../modules/ListTasksUseCases/GetAllTasksUseCase/GetAllTasksController.ts";
import { DeleteTaskController } from "../modules/ListTasksUseCases/DeleteTaskUseCase/DeleteTaskController.ts";
import { UpdateTaskController } from "../modules/ListTasksUseCases/UpdateTaskUseCase/UpdateTaskController.ts";

const taskRoutes= Router()

const createTaskController= new CreateTaskController()
const getAllTasks= new GetAllTasksController()
const deleteTask= new DeleteTaskController()
const updateTask= new UpdateTaskController()





taskRoutes.post('/', createTaskController.handle)
taskRoutes.get('/', getAllTasks.handle)
taskRoutes.delete('/', deleteTask.handle)
taskRoutes.patch('/', updateTask.handle)


export{taskRoutes}