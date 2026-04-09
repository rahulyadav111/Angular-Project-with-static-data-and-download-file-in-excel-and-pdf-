import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  Users=[
    { id: 1, name: 'Rahul Yadav', contactnumber: 1234567891, emailid: "rahulyadav@gmail.com" },
    { id: 2, name: 'Raj Yadav',   contactnumber: 1234567892, emailid: "Rajyadav@gmail.com" },
    { id: 3, name: 'Akash Yadav', contactnumber: 1234567893, emailid: "Akashyadav@gmail.com" },
    { id: 4, name: 'Shyam Yadav', contactnumber: 1234567894, emailid: "Shyamyadav@gmail.com" },
    { id: 5, name: 'singh Yadav', contactnumber: 1234567895, emailid: "singhyadav@gmail.com" }
  
  ]



  constructor( private router: Router) {}
  
  goToHome() {
    // navigate to Home page
    this.router.navigate(['/home']);
  }


   goToUserDetails() {
    // navigate to Home page
    this.router.navigate(['/user-details']);
  }


}
