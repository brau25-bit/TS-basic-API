import {Request, Response, NextFunction} from 'express'
import { userDTO } from '../dto/userDTO.js'
import { ApiService } from '../service/service.js'

export class ApiController {
    static async create(req: Request, res: Response, next: NextFunction){
        try {
            const user: userDTO = req.body

            const result = await ApiService.create(user)

            return res.status(result.statusCode).json()
        } catch (error) {
            next(error)
        }
    }

    static async get(req: Request, res: Response, next: NextFunction){
        try {
            const userId: string = req.params.id as string

            const result = await ApiService.get(userId)

            return res.status(result.statusCode).json()
        } catch (error) {
            next(error)
        }
    }
}