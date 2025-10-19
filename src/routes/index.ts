import { Router } from "express";
import { taskRoutes } from "./task.router.ts";


const routes = Router()
routes.use('/tasks', taskRoutes)

export {routes}