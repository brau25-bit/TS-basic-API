import z from 'zod'

const userSchema = z.object({
    name: z.string()
        .min(2)
        .max(50),

    lastName: z.string()
        .min(2)
        .max(50),

    age: z.number()
        .min(18)
        .max(99)
})

const partialUser = userSchema.partial()

export {userSchema, partialUser}