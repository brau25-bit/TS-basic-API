import { Router } from "express";
import { ApiController } from "../controller/controller.js";
import { userSchema, partialUser} from "../schema/user.schema.js";
import { validateSchema } from "../middleware/validateSchema.js";

const apiRouter = Router()

apiRouter.post('/', validateSchema(userSchema), ApiController.create)

apiRouter.get('/', validateSchema(partialUser), ApiController.get)

export default apiRouter
