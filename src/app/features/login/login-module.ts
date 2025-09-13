import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing-module';
import { LoginForm } from './components/login-form/login-form';

@NgModule({
  declarations: [LoginForm],
  imports: [CommonModule, LoginRoutingModule],
})
export class LoginModule {}
