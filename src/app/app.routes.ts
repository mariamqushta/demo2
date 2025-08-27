import { Routes } from '@angular/router';
import { Home } from './Component/home/home';
import { Parent } from './Component/parent/parent';
import { Data } from './Component/data/data';

export const routes: Routes = [
    {path:'home',component:Home},
    {path:'card',component:Parent},
    {path:'data',component:Data},
    { path: '', redirectTo: 'home', pathMatch: 'full' }, // ✅ default route
   { path: '**', redirectTo: 'home' }
    
];
