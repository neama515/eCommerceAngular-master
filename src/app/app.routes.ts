import { Routes } from '@angular/router';

import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/home/home').then((component) => component.Home),
    title: 'Home',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./layout/product-list/product-list').then(
        (component) => component.ProductList,
      ),
    title: 'Products',
  },
  {
    path: 'products/:slug',
    loadComponent: () =>
      import('./layout/product-details/product-details').then(
        (component) => component.ProductDetails,
      ),
    title: 'Product Details',
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./layout/categories/categories').then(
        (component) => component.Categories,
      ),
    title: 'Categories',
  },
  {
    path: 'sub-categories',
    loadComponent: () =>
      import('./layout/sub-categoris/sub-categoris').then(
        (component) => component.SubCategoris,
      ),
    title: 'Sub Categories',
  },
  {
    path: 'testimonials',
    loadComponent: () =>
      import('./layout/testimonials/testimonials').then(
        (component) => component.Testimonials,
      ),
    title: 'Testimonials',
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./layout/cart/cart').then((component) => component.Cart),
    title: 'Cart',
  },
  {
    path: 'order',
    loadComponent: () =>
      import('./layout/order/order').then((component) => component.Order),
    title: 'Order',
  },
  {
    path: 'account',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./layout/account/account').then((component) => component.Account),
    title: 'Account',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then((component) => component.Login),
    title: 'Login',
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./register/register').then((component) => component.Register),
    title: 'Register',
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'home',
      },

      {
        path: 'products',
        loadComponent: () =>
          import('./dashboard/products/products').then(
            (component) => component.Products,
          ),
        title: 'Dashboard Products',
      },
      {
        path: 'categories',
        loadComponent: () =>
          import('./dashboard/categories/categories').then(
            (component) => component.Categories,
          ),
        title: 'Dashboard Categories',
      },
      {
        path: 'sub-categories',
        loadComponent: () =>
          import('./dashboard/sub-categories/sub-categories').then(
            (component) => component.SubCategories,
          ),
        title: 'Dashboard Sub Categories',
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./dashboard/orders/orders').then(
            (component) => component.Orders,
          ),
        title: 'Dashboard Orders',
      },
      {
        path: 'testimonials',
        loadComponent: () =>
          import('./dashboard/testimonials/testimonials').then(
            (component) => component.Testimonials,
          ),
        title: 'Dashboard Testimonials',
      },
      {
        path: 'users',
        loadComponent: () =>
          import('./dashboard/users/users').then((component) => component.Users),
        title: 'Dashboard Users',
      },
      {
        path: 'testimonials',
        loadComponent: () =>
          import('./dashboard/testimonials/testimonials').then(
            (component) => component.Testimonials,
          ),
        title: 'Dashboard Testimonials',
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./dashboard/reports/reports').then(
            (component) => component.Reports,
          ),
        title: 'Dashboard Reports',
      },
    ],
  },
  {
    path: 'not-found',
    loadComponent: () =>
      import('./not-found/not-found').then((component) => component.NotFound),
    title: 'Not Found',
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
