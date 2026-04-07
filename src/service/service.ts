import { userDTO } from "../dto/userDTO.js";
import { ApiRepository } from "../repository/repository.js";

export class ApiService {
    static async create(user: userDTO){
        const {name, lastName, age} = user

        const result = await ApiRepository.create(name, lastName, age)

        if(!result) throw {
            code: 403,
            message: "No se pudo crear"
        }

        return {
            statusCode: 201,
            data: result
        }
    }

    static async get(userId: string){
        const result = await ApiRepository.get(userId)

        if(!result) throw {
            code: 404,
            message: "No encontrado"
        }
        
        return {
            statusCode: 200,
            data: result
        }
    }
}