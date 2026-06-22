import { Injectable } from "@angular/core";

export interface IAuthRemoteDataSource {
    login(username: string, password: string): Promise<void>

    register(username: string, password: string): Promise<void>
}

@Injectable({
    providedIn: 'root'
})
export class AuthRemoteDataSource implements IAuthRemoteDataSource {
    async login(username: string, password: string): Promise<void> {
        // TODO: Implementar a lógica de login
        await new Promise(resolve => setTimeout(resolve, 1000));
        throw new Error("Method not implemented.");
    }

    async register(username: string, password: string): Promise<void> {
        // TODO: Implementar a lógica de registro
        await new Promise(resolve => setTimeout(resolve, 1000));
        throw new Error("Method not implemented.");
    }
}