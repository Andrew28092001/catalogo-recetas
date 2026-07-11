import { Injectable } from '@angular/core';
import { Recipe } from '../models/recipe.model';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {

  private recipes: Recipe[] = [

    {
      id:1,
      name:'Pizza',
      minutes:30,
      favorite:true
    },

    {
      id:2,
      name:'Lasaña',
      minutes:45,
      favorite:false
    }

  ];

  getAll(): Recipe[]{

    return this.recipes;

  }

  getById(id:number): Recipe | undefined{

    return this.recipes.find(recipe=>recipe.id===id);

  }

  add(name:string, minutes:number): void{

    const newId=this.recipes.length

    ? Math.max(...this.recipes.map(recipe=>recipe.id))+1

    :1;

    this.recipes.push({

      id:newId,

      name:name,

      minutes:minutes,

      favorite:false

    });

  }

  toggleFavorite(id:number): void{

    const recipe=this.getById(id);

    if(recipe){

      recipe.favorite=!recipe.favorite;

    }

  }

}