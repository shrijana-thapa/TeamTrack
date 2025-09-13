import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginForm } from './features/login/components/login-form/login-form';

const routes: Routes = [
  {
    path: '',
    component: LoginForm,
  },
  {
    path: 'login',
    loadChildren: () =>
      import('../app/features/login/login-module').then((m) => m.LoginModule),
  },
  {
    path: 'signup',
    loadChildren: () =>
      import('../app/features/signup/signup-module').then(
        (m) => m.SignupModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
