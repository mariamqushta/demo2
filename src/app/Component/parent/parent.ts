import { Component } from '@angular/core';
import { ICategury } from '../../Interface/icategury';
import { FormsModule } from '@angular/forms';
import { Cart } from '../cart/cart';

@Component({
  selector: 'app-parent',
  imports: [FormsModule,Cart],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
  selectedId:number;
  Total:number;
  categorylist:ICategury[];
  constructor(){
    this.selectedId=0
    this.Total=0;
    this.categorylist=[
      {"id":1,"name":"first"},
      {"id":2,"name":"second"}
    ]
  }
  Ontatal(data:any){
    this.Total=data
  }

}
