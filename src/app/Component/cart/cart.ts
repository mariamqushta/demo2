import { Component, Input, OnChanges, output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../Interface/iproduct';
import { ICategury } from '../../Interface/icategury';
import { Box } from '../../Directives/box';
import { CurrencyPipe, DatePipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [Box,CurrencyPipe,JsonPipe,DatePipe],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart implements OnChanges {
  productlist:Iproduct[];
  filteredlist:Iproduct[];
  Totalprice:number;
  sendedTotal=output<number>();
  @Input() sendedId:number;
  // today: number = Date.now();
  constructor(){
    this.Totalprice=0;
    this.sendedId=0;
    this.productlist=[
      {"id":1,"price":400,"name":"one","img":"360_F_118396217_l02xTLRakFADBX5TY0CXjvDSh5BaW6y8.jpg","Quantinty":1,CategoryId:1},
      {"id":2,"price":400,"name":"two","img":"133983613612784049.jpg","Quantinty":40,CategoryId:2},
      {"id":3,"price":400,"name":"three","img":"133990467579115859.jpg","Quantinty":1,CategoryId:2},
      {"id":4,"price":400,"name":"four","img":"133997624986231429.jpg","Quantinty":500,CategoryId:1},
      {"id":5,"price":400,"name":"five","img":"download.jpg","Quantinty":0,CategoryId:2}
    ]
   this.filteredlist=this.productlist

  }

  filtercard(){
    this.filteredlist=this.productlist.filter((p)=>p.CategoryId==this.sendedId)
  }

  calucateprice(count:any,productprice:Iproduct)
  {
    if(count>productprice.Quantinty){
      alert("invalid quantity")
      return
    }
    this.Totalprice+=count*productprice.price
    productprice.Quantinty-=count
    this.sendedTotal.emit(this.Totalprice)
  }
  ngOnChanges(changes: SimpleChanges): void {
      this.filtercard()
  }

}
