import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  useLetters = false;
  useNumbers = false;
  useSymbols = false;
  length = 12;
  generatedPassword = '';

  get isValid(): boolean {
    return this.useLetters || this.useNumbers || this.useSymbols;
  }

  generate(): void {
    if (!this.isValid) return;

    const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let charset = '';
    if (this.useLetters) charset += letters;
    if (this.useNumbers) charset += numbers;
    if (this.useSymbols) charset += symbols;

    let password = '';
    for (let i = 0; i < this.length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      password += charset[randomIndex];
    }

    this.generatedPassword = password;
  }
}