import { Component, signal } from '@angular/core';
import { Cart } from './Component/cart/cart';
import { Parent } from './Component/parent/parent';


@Component({
  selector: 'app-root',
  imports: [Parent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Demo2');
}
