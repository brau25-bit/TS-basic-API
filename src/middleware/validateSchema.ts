import { Request, Response, NextFunction } from "express"
import { ZodTypeAny } from "zod"

export const validateSchema = (schema: ZodTypeAny) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = schema.safeParse(req.body)

            if(!parsed.success) throw {
                code: 400,
                message: "Datos invalidos, revisa los datos que estas ingresando"
            }

            req.body = parsed.data

            next()
        } catch (error) {
            next(error)
        }
    }
}