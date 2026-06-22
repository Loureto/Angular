import { Component, inject } from '@angular/core';

import { MatButton } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

import { LoginViewModel } from './login.viewmodel';
import { LoginEnum } from '../../../domain';


@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [MatButton, MatFormFieldModule, MatInputModule],
  providers: [LoginViewModel],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  readonly vm = inject(LoginViewModel);
  readonly status = LoginEnum;

  onSubmit(): Promise<void> {
    return this.vm.login();
  }
}