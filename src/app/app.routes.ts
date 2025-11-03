import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Pagenotfound } from './pagenotfound/pagenotfound';
import { Register } from './register/register';
import { Resetpwd } from './resetpwd/resetpwd';
export const routes: Routes = [
    {path:'login', component:Login},
    {path:'register', component:Register},
    {path:'home', component:Home},
    {path: 'resetpwd', component:Resetpwd},
    {path:'', redirectTo:'home', pathMatch:'full'},
    {
        path:'**',
        component:Pagenotfound
    }
];
