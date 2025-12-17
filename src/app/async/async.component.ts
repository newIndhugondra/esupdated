import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-async',
  templateUrl: './async.component.html',
  styleUrl: './async.component.css'
})

export class AsyncComponent {
  testObservable = new Observable((Observer)=>{
    setTimeout(()=> Observer.next("Hello.world!"),1000);
    setTimeout(()=>Observer.next("Hello.Asia!"),2000);
    setTimeout(()=>Observer.next("Hello.India!"),3000);
    setTimeout(()=> Observer.next("Hello.Karnataka!"),4000);
    setTimeout(()=>Observer.next("Hello.bangalore "),5000);
   
  });
  data:any;
  scores:any;
  testObservable2= new Observable((observer)=>{
    observer.next([20,23,42,56,32]);
  });
  publish():any{
    this.testObservable.subscribe((data)=>{
        this.data=data;
        console.log(data);
    });
  }
  publish2():any{
     this.testObservable2.subscribe((scores)=>{
       this.scores=scores;
       console.log(scores);
     });
  }
  
  testObservable3= new Observable((Observer)=>{
    throw new Error('cannot proceed');
  });
  
  publish3():any{
    this.testObservable3.subscribe({
      next:(data:any)=>{console.log('got data',data);},error:(er:any)=>{
      console.log('got error respons',er);}
    });


}
}