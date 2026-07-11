import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { RecipeService } from '../../services/recipe.service';
import { Recipe } from '../../models/recipe.model';

@Component({

  selector:'app-detail',

  standalone:true,

  imports:[
    CommonModule,
    IonicModule
  ],

  templateUrl:'./detail.page.html'

})

export class DetailPage implements OnInit{

  recipe: Recipe | undefined;

  constructor(

    private route: ActivatedRoute,

    public recipeService: RecipeService

  ){}

  ngOnInit(){

    const id = Number(

      this.route.snapshot.paramMap.get('id')

    );

    this.recipe = this.recipeService.getById(id);

  }

}