import { Component } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { RuppeePipe } from '../ruppee-pipe';

@Component({
  selector: 'app-product-details',
  imports: [MatCardModule, MatButtonModule, RouterLink, RuppeePipe],      //Custom pipe
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
  standalone:true
})
export class ProductDetails {
  constructor(private ps : ProductService, private ar: ActivatedRoute){}

product!:Product
productId:any
ngOnInit()
{
  this.productId=this.ar.snapshot.params["id"]
  console.log(this.productId)
  this.ps.getProductById(this.productId).subscribe((data)=>{this.product=data})
}
}
