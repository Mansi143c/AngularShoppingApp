import { Routes } from '@angular/router';
//import { HomeComp } from './home-comp/home-comp';

export const routes: Routes = [

    ////////////////Eager Loading///////////////
    
// {
//     path: '',
//     component:HomeComp
// },

    //////////////////lazy loading//////////////
{
    path: '',
    loadComponent:()=>import('./home-comp/home-comp').then(m=>m.HomeComp)
},
{
    path: 'products',
    loadComponent:()=>import('./product-card/product-card').then(m=>m.ProductCard)
},
{
    path: 'product/:id',
    loadComponent:()=>import('./product-details/product-details').then(m=>m.ProductDetails)
},
{
    path: 'add',
    loadComponent:()=>import('./add-product/add-product').then(m=>m.AddProduct)
},
{
    path: 'edit/:id',
    loadComponent:()=>import('./edit-product/edit-product').then(m=>m.EditProduct)
},

];


