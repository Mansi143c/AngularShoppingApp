import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-product',
  imports: [MatButtonModule, FormsModule, MatInputModule],
  templateUrl: './add-product.html',
  styleUrl: './add-product.css',
})
export class AddProduct {
ts=inject(ToastrService)
constructor(private ps:ProductService, private rt:Router){}
addProduct:Product={
    brand: '',
    image:'',
    currentPrice:0,
    standardPrice: 0,
    discount: 0,
    name: ''
}
addProductMethod(){
  console.log("product submitted", this.addProduct)

  //************************Add data to db*****************************//
  this.ps.addProductData(this.addProduct).subscribe(()=>this.ts.success('Product added'))
  
  //**********************Navigate back to home*****************************//
  this.rt.navigateByUrl('/')
}
}
