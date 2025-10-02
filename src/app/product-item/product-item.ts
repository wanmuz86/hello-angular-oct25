import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../product';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-product-item',
  imports: [CurrencyPipe,UpperCasePipe],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItem {
  // ! means will be assigned
  // Non nullable because no default value
  @Input() currentProduct!:Product 
  // EventEmitter that will pass number / format of the id
  @Output() deleteItem = new EventEmitter<number>();

  // Of type Product or null -> can be null
//  @Input() currentProduct:Product | null = null


deleteItemPressed(){
  // Pass the id to the parent
  // Call it from parent and use ES6 topic seen yesterday 
  // to delete the item from array
  this.deleteItem.emit(this.currentProduct.id);
}
}
