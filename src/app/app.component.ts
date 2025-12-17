import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //template :'<h1>{{title}} </h1> <h2>{{subject}}</h2>',
  //styles:'body{color:lightgrey;}h1{background:pale;}h2{color : green}',
  templateUrl: './app.component.html',
   styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Himaaa';
  subject='Introduction to Angular';

  dateStarted = new Date();
  location = "bengaluru @Shantiniketan";
}
