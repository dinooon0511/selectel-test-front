import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align: center; padding: 100px 20px; font-family: Arial, sans-serif;">
      <h1>Привет!</h1>
      <p style="font-size: 1.2rem; margin: 20px 0;">Добро пожаловать!</p>
      <a
        routerLink="/menu"
        style="background: #0066ff; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-size: 1.1rem;"
      >
        Перейти к меню с чекбоксами →
      </a>
    </div>
  `,
})
export class HomeComponent {}
