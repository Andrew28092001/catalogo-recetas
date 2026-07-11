import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { RecipeService } from '../../services/recipe.service';

@Component({

  selector:'app-new-recipe',

  standalone:true,

  imports:[
    CommonModule,
    FormsModule,
    IonicModule
  ],

  templateUrl:'./new-recipe.page.html'

})

export class NewRecipePage{

  name='';

  minutes:number | null = null;

  constructor(

    private recipeService:RecipeService,

    private router:Router

  ){}

  saveRecipe(){

    if(

      this.name.trim()

      &&

      this.minutes !== null

      &&

      this.minutes > 0

    ){

      this.recipeService.add(

        this.name,

        this.minutes

      );

      this.router.navigate(['/home']);

    }

  }

}