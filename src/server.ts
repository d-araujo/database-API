import  express from "express"
import { routes } from "./routes/index.ts"
import { AppError } from "./errors/Errors.ts"
import type { Request,Response,NextFunction } from "express"
const app= express()

app.use(express.json())

app.use(routes)

app.use(function (err: Error, req: Request, res: Response, next:NextFunction) {
  if(err instanceof AppError){
    return res.status(err.statusCode).send({message: err.message});
  }

  return res.status(500).send({message: err.message})
});

app.listen(3333, () =>{
    console.log('Server runing in port 3333')
})