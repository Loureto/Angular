import {   Injectable, signal, inject } from "@angular/core";
import { AuthRepository } from "../../../data";
import { LoginEnum } from "../../../domain";

@Injectable()
export class LoginViewModel {
    private readonly repository = inject(AuthRepository);

    readonly email = signal<string>('Login');
    readonly password = signal<string>('Login');
    readonly status = signal<LoginEnum>(LoginEnum.initial);

    async login(): Promise<void> {
        this.status.set(LoginEnum.loading);

        const result = await this.repository.login(this.email(), this.password());
        
        result.fold(
            (error) => {
                console.error('Login failed:', error);
                this.status.set(LoginEnum.error);
            },
            (data) => {
                console.log('Login successful');
                this.status.set(LoginEnum.success);
            }
        );
    }
}