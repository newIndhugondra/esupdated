import { Component } from '@angular/core';
import { DataService } from '../data.service';
import { Product } from '../../Product';

@Component({
  selector: 'app-data2',
  templateUrl: './data2.component.html',
  styleUrl: './data2.component.css'
})
export class Data2Component {

products:Product[]=[];
productId:string="";
productd?:any; //other way
//product:Product=new Product();

  constructor(private dataService:DataService){

    this.products = dataService.getAllProducts();

  }

  getProduct():void{

    this.productd = this.dataService.getProductById(this.productId);//other way 

    // this.product = this.dataService.getProductById(this.productId);
  }
  }


