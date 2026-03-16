import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { Search } from '../search/search';
import { ProductService } from '../product-service';
import { Product } from '../product';
import { Router, NavigationEnd} from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-home-comp',
  imports: [ProductCard, Search ],
  templateUrl: './home-comp.html',
  styleUrl: './home-comp.css',
    standalone: true

})
export class HomeComp {
// type = 0
// types = [1, 2, 3, 4, 5,6 ,7, 8, 9,10]
// products = [
//   {
//     "id": "1",
//     "brand": "Laniege",
//     "image": "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494590791/gBq4sp1W_-000000000494590791_1.jpg",
//     "currentPrice": "1000",
//     "standardPrice": "2000",
//     "discount": "50",
//     "name": "Glaze Craze Tinted Lip Serum"
//   },
//   {
//     "id": "2",
//     "brand": "Charlotte Tilbury",
//     "image": "https://images-static.nykaa.com/media/catalog/product/5/8/58f72865060542728485_1.jpg",
//     "currentPrice": "3650",
//     "standardPrice": "3650",
//     "discount": "NA",
//     "name": "Matte Revolution"
//   },
//   {
//     "id": "3",
//     "brand": "YSL",
//     "image": "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494474896/gfovj_Wdn2i-000000000494474896_1.jpg",
//     "currentPrice": "4000",
//     "standardPrice": "4000",
//     "discount": "NA",
//     "name": "Rouge Pur Couture The Slim Radical Lipstick"
//   },
//   {
//     "id": "4",
//     "brand": "YSL",
//     "image": "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/000000000494474874/IhX01L6MQeb-000000000494474874_1.jpg",
//     "currentPrice": "4300",
//     "standardPrice": "4300",
//     "discount": "NA",
//     "name": "Rouge Pur Couture Lipstick"
//   },
//   {
//     "id": "5",
//     "brand": "M.A.C",
//     "image": "https://img01.ztat.net/article/spp-media-p1/257a2fa8bcc748e2b9a55a768b7e4ed6/d58f793b1911464b9b936fe4584c94ad.jpg?imwidth=300&filter=packshot",
//     "currentPrice": "1150",
//     "standardPrice": "1150",
//     "discount": "NA",
//     "name": "MACximal Mini Matte Red Lipstick"
//   },
// ]

//////////////////////////New way of injecting services///////////////////////
// ps = inject(ProductService)
constructor(private ps : ProductService,private rt: Router){}

products:Product[] =[]
filteredProduct:Product[] =[]


ngOnInit()
{
    console.log('HomeComp ngOnInit fired');
    this.ps.getProducts().subscribe((data)=>{
    console.log(data)
    this.products = data
    this.filteredProduct = this.products
  })
 

  //********************************************testing navigation issue*********************************//

  // this.rt.events
  //   .pipe(filter(event => event instanceof NavigationEnd))
  //   .subscribe(() => {
  //     if (this.rt.url === '/') {
  //       this.loadComponents();
  //     }
  //   });

  //********************************************testing navigation issue*********************************//

}

onViewProduct(id:any)
{
  console.log("Data passed from child to parent", id)

//********************************************For Navigation*********************************//
  this.rt.navigateByUrl("/product/"+id)
//********************************************For Navigation*********************************//

}

onSearch(search:any)
{
  console.log("home: ",search)
  if(search)
  {  this.filteredProduct = this.products.filter(x=>x.name.toLowerCase().includes(search.toLowerCase()))}
  else
  {  this.filteredProduct = this.products}

}

}
