import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,RouterLink,
            RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
protected readonly title = 'WELCOME TO ANGULAR SW14';
  // Declear variable using TypeScript
  studentid: Number = 100;
  studentname: String ="Sovann Nita";
  subject: String="Web Development III";
  dob: Date = new Date("2026-04-16");

  productId: number = 1;
  productName: string = "Laptop";
  qty: number = 2;
  price: number = 800;

  description: string = "High performance laptop";
  created_date: Date = new Date();

  // Calculate amount
  get amount(): number {
    return this.qty * this.price;
  }
}
