import { userSchema, partialUser } from "../schema/user.schema.js"
import z from 'zod'

export type userDTO = z.infer<typeof userSchema>
export type userUpdateDTO = z.infer<typeof partialUser>