import { Component } from '@angular/core';
import { Product } from '../../Product';

@Component({
  selector: 'app-data',
  templateUrl: './data.component.html',
  styleUrl: './data.component.css'
})
export class DataComponent {
  productId = 101;
  productName = "MacBook Retina +";
  productDescription = "Fastest,thinnest and lightweight laptop ";
  price = 140000;
  qty = 100;
  isAvailable: string = this.qty > 0 ? ": Hurray! The product is available" : "Out of Stock !Try checking it";
  shipping: string = this.price > 1000000 ? "green" : "red";
  canOrder: boolean = this.qty <= 0 ? true : false;

  orderedQty: number = 0
  displayOrderedQty(): void {
    console.log('from order' + this.orderedQty);
  }

  isMember: boolean = false;

  presentQty: number = 0;
  plusOrder(): void {
    if (this.presentQty > 10) {
      console.error('cannot add > 0');

    }
    this.presentQty = this.presentQty + 1;
  }
  minusOrder(): void {
    if (this.presentQty < 0) {
      console.error('cannot add < 0');
    }
    else
      this.presentQty = this.presentQty - 1;
  }

  placeOrder(): void {
    console.log('order placed');
  }

  products: Product[] = []

   constructor(){

    this.products[0] = new Product('s1021', 'Tata', 'Dish TV', 10, 2500,'assets/images/bulbs.jpg'),
    this.products[1] = new Product('K3023', 'Wipro', 'Blubs', 210, 300,'assets.images.dish-tv.jpg'),
    this.products[2] = new Product('mp3421', 'TVS', 'Belts', 210, 5500,'assets/images/bulbs.jpg'),
    this.products[3] = new Product('tg021', 'Reliance', 'Dish TV', 50, 4500,'assets.images.dish-tv.jpg'),
    this.products[4] = new Product('po432', 'ActFiber', 'Router', 60, 1400,'assets/images/bulbs.jpg'),
    this.products[5] = new Product('ji909', 'Samsung', 'Smart TV', 50, 72500,'assets.images.dish-tv.jpg'),
    this.products[6] = new Product('bs654', 'LG', 'Airconditioners', 20, 52500,'assets/images/bulbs.jpg'),
    this.products[7] = new Product('vh675', 'Crompton','Ceiling Fans',25,1500,'assets.images.dish-tv.jpg'),
    this.products[8] = new Product('h2901', 'Carrier','Aircondirioners',5,50500,'assets/images/bulbs.jpg'),
    this.products[9] = new Product('yu721', 'Usha', 'Table fans', 40, 1200,'assets.images.dish-tv.jpg'),
    this.products[10] = new Product('re454', 'One+', 'Mobiles', 50, 82500,'assets/images/bulbs.jpg')
    }



}
