import { Routes } from '@angular/router';
import { loginComponent } from './pages/login/login.component';
import { LandingComponent } from './pages/layouts/landing/landing.component';

export const routes: Routes = [
    {
        path:"login",
        component:loginComponent
    }
    // {
    //     path:'',
    //     redirectTo:'/',
    //     pathMatch:'full'
    // }
    // {
    //     path:'**',
    //     component:PageNotFoundComponent
    // }
    ,
    {
        path:'landPages',
        component:LandingComponent
    }
    
];
