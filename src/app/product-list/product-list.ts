import { Component } from '@angular/core';
import { CreateProduct } from "../create-product/create-product";
import { ProductItem } from "../product-item/product-item";
import { Product } from '../product';

@Component({
  selector: 'app-product-list',
  imports: [CreateProduct, ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {

  //  a list of products , id, name, price
  products : Product[] = [
    {
      id:1,
      "name":"iPhone 17 Pro 256",
      "price":6999
    },
    {
      id:2,
      "name":"iPhone 17 Pro 512",
      "price":7999
    },
    {
      id:3,
      "name":"Xiaomi 15",
      "price":5999
    }
  ]

  onAddNewProduct(newProduct:Product){
    // Get the id of the last product, and add 1 to i 
    const currentId = this.products[this.products.length-1].id + 1;
    newProduct = {...newProduct,id:currentId};
    this.products = [...this.products, newProduct];
  }

  onDeleteItem(id:number){
    // Return all the products that the id is different than the given id
    this.products = this.products.filter(val => val.id !== id);
  }

}
