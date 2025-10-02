import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { Footer } from './footer/footer';

import { Counter } from './counter/counter';
import { ProductList } from "./product-list/product-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Counter, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Variable declaration using TypeScript
  // : (of type) // string, number, boolean, []
  name:string = "Muzaffar";
  age:number = 40;
  location:string = "Bangi";
  tired:boolean = true;
  // Declare an array of number
  scores:number[] = [70,90,100,60,80];
}
