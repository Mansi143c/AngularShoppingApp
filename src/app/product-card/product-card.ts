import { Component, Input, Output, EventEmitter} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { Product } from '../product';
import { Router } from '@angular/router';
import { UpperCasePipe } from '@angular/common';
import { RuppeePipe } from '../ruppee-pipe';


@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatButtonModule, UpperCasePipe, RuppeePipe],     //Custom pipe
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  standalone: true
})
export class ProductCard {

  ////////////////////////Component communication////////////////////////////////////

  @Input() product!:Product;
  @Output() viewProduct=new EventEmitter<any>();
  constructor(private rt:Router){}
  view()
  {
    console.log("View button clicked")
    this.viewProduct.emit(this.product?.id)
     // this.rt.navigateByUrl("/product/"+this.product?.id)

    //console.log(this.product.id)
  }
}
