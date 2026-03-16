import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../product-service';
import { Product } from '../product';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-product',
  imports: [FormsModule, ReactiveFormsModule, MatInputModule, MatButtonModule],
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
  standalone:true
})
export class EditProduct {
//constructor(private fb:FormBuilder){}
fb = inject(FormBuilder)
ar = inject(ActivatedRoute)
ps = inject(ProductService)
rt = inject(Router)
ts = inject(ToastrService)
productForm:FormGroup=this.fb.group({
  name:[''],
  brand:[''],
  image:[''],
  currentPrice:[''],
  standardPrice:[''],
  discount:['']
})
productId:number=0
ngOnInit()
{
  this.productId = this.ar.snapshot.params['id']
  this.ps.getProductById(this.productId).subscribe((data)=>{
    this.productForm.patchValue(data)
  })
}
editProductMethod(){
  console.log("form edited: ", this.productForm.value)
  console.log("product id: ", this.productId)

  this.ps.updateProduct(this.productForm.value, this.productId).subscribe(result=>
    {
      this.ts.success("Product updated")
      this.rt.navigateByUrl("/")
    })
}
}
