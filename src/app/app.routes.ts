import { Routes } from '@angular/router';
import { Aboutus } from './UI/aboutus/aboutus';
import { Service } from './UI/service/service';
import { Home } from './UI/home/home';
import { Product } from './UI/product/product';
import { Singleview } from './UI/singleview/singleview';
import { Cyber } from './UI/cyber/cyber';
import { Cloud } from './UI/cloud/cloud';
import { Data } from './UI/data/data';

export const routes: Routes = [
     {path:'home',component:Home},
    {path:'about',component:Aboutus},
    {path:'service',component:Service},
    {path:'product',component:Product},
    {path:'singleview-list/:titleid',component:Singleview},
    { path: 'cyber', component: Cyber },
    { path: 'cloud', component: Cloud },
    { path: 'data', component: Data },
];
