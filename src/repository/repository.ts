import { promiseHooks } from 'node:v8'
import { pool } from '../db/db.config.js'
import { randomUUID } from 'node:crypto'

export class ApiRepository {
    static async create(name: string, lastName: string, age: number){
        const id = randomUUID()
        
        const query = `
            INSERT INTO users (id, name, last_name, age)
            VALUES ($1, $2, $3, $4)
            RETURNING *
        `

        const values = [id, name, lastName, age]

        const result = await pool.query(query, values)

        return result.rows[0]
    }

    static async get(userId: string){
        const query = `
            SELECT * FROM users WHERE id = $1
        `
        
        const result = await pool.query(query, [userId])

        return result.rows[0]
    }
}