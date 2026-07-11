import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'home',
    pathMatch:'full'
  },

  {
    path:'home',

    loadComponent:()=>

      import('./pages/home/home.page').then(m=>m.HomePage)

  },

  {
    path:'new',

    loadComponent:()=>

      import('./pages/new-recipe/new-recipe.page').then(m=>m.NewRecipePage)

  },

  {
    path:'detail/:id',

    loadComponent:()=>

      import('./pages/detail/detail.page').then(m=>m.DetailPage)

  }

];