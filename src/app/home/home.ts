import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

constructor(private router: Router) {}

goToAbout() {
this.router.navigate(['/about']); // navigate to About page
}

Name="Rahul yadav.."
contactNumber= 1234567890;
emailid="rahulyadav@example.com";


// property binding here 
imageUrl="https://www.dreamstime.com/stock-images-flowers-image4929984";





}
