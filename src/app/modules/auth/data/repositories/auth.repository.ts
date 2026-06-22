import { Injectable, inject } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { Either, left, right } from "../../../../core";
import { AuthError, IAuthRepository } from "../../domain";
import { AuthRemoteDataSource } from "..";

@Injectable({
    providedIn: 'root'
})
export class AuthRepository implements IAuthRepository {
    private readonly remote = inject(AuthRemoteDataSource);

    async login(username: string, password: string): Promise<Either<AuthError, void>> {
        try {
            await this.remote.login(username, password);
            return  right();
        } catch (e) {
            if (e instanceof HttpErrorResponse) {
                return left(AuthError.fromStatusCode(e.status, e.error?.message));
            }
            return left(AuthError.unexpected());
        }
    }
    
    async register(username: string, password: string): Promise<Either<AuthError, void>> {
        try {            
            await this.remote.register(username, password);
            return  right();
        } catch (e) {
            if (e instanceof HttpErrorResponse) {
                return left(AuthError.fromStatusCode(e.status, e.error?.message));
            }      
            return left(AuthError.unexpected());
        }
    }
}