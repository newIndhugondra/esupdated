import { Component } from '@angular/core';
import { Product } from '../../Product';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  products: Product[] = [];

  constructor() {
    this.products = [
      new Product('s1021','Tata','Dish TV',10,2500,'assets/images/bulbs.jpg'),
      new Product('K3023','Wipro','Bulbs',210,300,'assets/images/bulbs.jpg'),
      new Product('mp3421','TVS','Belts',210,5500,'assets/images/bulbs.jpg'),
      new Product('tg021','Reliance','Dish TV',50,4500,'assets/images/bulbs.jpg'),
      new Product('po432','ActFiber','Router',60,1400,'assets/images/bulbs.jpg'),
      new Product('ji909','Samsung','Smart TV',50,72500,'assets/images/bulbs.jpg'),
      new Product('bs654','LG','Airconditioners',20,52500,'assets/images/bulbs.jpg'),
      new Product('vh675','Crompton','Ceiling Fans',25,1500,'assets/images/bulbs.jpg'),
      new Product('h2901','Carrier','Airconditioners',5,50500,'assets/images/bulbs.jpg'),
      new Product('yu721','Usha','Table fans',40,1200,'assets/images/bulbs.jpg'),
      new Product('re454','One+','Mobiles',50,82500,'assets/images/bulbs.jpg')
    ];
  }

  increaseQty(index: number) {
    this.products[index].qty++;
  }

  decreaseQty(index: number) {
    if (this.products[index].qty > 0) {
      this.products[index].qty--;
    }
  }
}
