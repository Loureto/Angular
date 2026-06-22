import { Either } from "../../../../core";
import { AuthError } from "../errors/auth.error";

export interface IAuthRepository {
    login(username: string, password: string): Promise<Either<AuthError, void>>;
    
    register(username: string, password: string): Promise<Either<AuthError, void>>;
}