import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MathService } from '../math.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-calculation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculation.component.html',
  styleUrls: ['./calculation.component.css']
})
export class CalculationComponent {
  addA = 0;
  addB = 0;
  addResult: number | null = null;

  base = 0;
  height = 0;
  areaResult: number | null = null;

  recipes: any[] = [];
  comments: any[] = [];
  selectedRecipes: Set<number> = new Set();
  selectedComments: Set<number> = new Set();

  constructor(private math: MathService, private http: HttpClient) {}

  doAdd() {
    this.math.add(Number(this.addA), Number(this.addB)).subscribe((res) => {
      this.addResult = res;
    });
  }

  calcTriangleArea() {
    this.math.triangleArea(Number(this.base), Number(this.height)).subscribe((res) => {
      this.areaResult = res;
    });
  }

  fetchRecipes() {
    this.http.get<any>('https://dummyjson.com/recipes').subscribe((data) => {
      this.recipes = data.recipes.map((recipe: any) => ({
        ...recipe,
        ingredients: recipe.ingredients || 'N/A',
        instructions: recipe.instructions || 'N/A',
        preptime: recipe.preptime || 'N/A'
      }));
    });
  }

  fetchComments() {
    this.http.get<any>('https://jsonplaceholder.typicode.com/posts/1/comments').subscribe((data) => {
      this.comments = data;
    });
  }

  toggleRecipeSelection(recipeId: number) {
    if (this.selectedRecipes.has(recipeId)) {
      this.selectedRecipes.delete(recipeId);
    } else {
      this.selectedRecipes.add(recipeId);
    }
  }

  toggleCommentSelection(commentId: number) {
    if (this.selectedComments.has(commentId)) {
      this.selectedComments.delete(commentId);
    } else {
      this.selectedComments.add(commentId);
    }
  }

  getSelectedComments() {
    return this.comments.filter(comment => this.selectedComments.has(comment.id));
  }

  getSelectedRecipes() {
    return this.recipes.filter(recipe => this.selectedRecipes.has(recipe.id));
  }
}