import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from './product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(public ps:HttpClient){}
  //products! : Observable<any>
  getProducts()
  {
    return this.ps.get<Product[]>("http://localhost:3000/products")
  }
  getProductById(id:number)
  {
    return this.ps.get<Product>("http://localhost:3000/products/"+id)
  }
}
