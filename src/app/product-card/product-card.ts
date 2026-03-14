import { Component, Input, Output, EventEmitter} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';


@Component({
  selector: 'app-product-card',
  imports: [MatCardModule, MatButtonModule],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
  standalone: true
})
export class ProductCard {

  ////////////////////////Component communication////////////////////////////////////

  @Input() product:any;
  @Output() viewProduct=new EventEmitter<any>();
  view()
  {
    console.log("View button clicked")
    this.viewProduct.emit(this.product?.id)
    //console.log(this.product.id)
  }
}
