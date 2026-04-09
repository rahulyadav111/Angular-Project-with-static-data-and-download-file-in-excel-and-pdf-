import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';   // important to import CommonModule for using directives like ngIf, ngFor etc. in the template
import { CommonModule } from '@angular/common';   // important to import CommonModule for using directives like ngIf, ngFor etc. in the template
import * as XLSX from 'xlsx';   // important to import xlsx library for exporting to excel
import jsPDF from 'jspdf'; // important to import jsPDF library for exporting to PDF
import autoTable from 'jspdf-autotable'; // important to import jsPDF-AutoTable library for exporting to PDF with tables

@Component({
  selector: 'app-user-details',
  standalone: true,
  imports: [FormsModule, CommonModule],  //important to import FormsModule and CommonModule for using ngModel and other directives in the template
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {
 // Form fields
  user = {
    name: '',
    email: '',
    age: '',
    address: '',
    gender: '',
    role: '',
    skills: [] as string[]
  };

 name: string = '';   // ✅ add this
  email: string = '';
  age: string = '';
  address: string = '';
  gender: string = '';
  role: string = '';
  skills: string[] = [];  
   // Dummy data list
  users: any[] = [];
 editIndex: number = -1; // track editing row

 roles = ['Admin', 'User', 'Manager']; // dropdown options
  skillsList = ['Angular', 'React', 'Node']; // checkbox options

  //Add or Update
  addUser() 
  {
    if (this.editIndex === -1) {
      // Add new user
      this.users.push({ ...this.user });
    } else {
      // Update existing user
      this.users[this.editIndex] = { ...this.user };
      this.editIndex = -1;
    }

    // Reset form
    this.user = { name: '', email: '', age: '' , address: '', gender: '', role: '', skills: [] };
  }

  // Edit user
  editUser(index: number) {
    this.user = { ...this.users[index] }; // fill form
    this.editIndex = index;
  }

  // // Submit function
  // addUser() {
  //   this.users.push({ ...this.user }); // add copy
  //   //console.log(this.users);

  //   // Reset form
  //   this.user = { name: '', email: '', age: '' , address: '', gender: '', role: '', skills: [] };
  // }

  deleteUser(index: number) {
  this.users.splice(index, 1);
}


// Checkbox handler
  onSkillChange(event: any) {
    const value = event.target.value;

    if (event.target.checked) {
      this.user.skills.push(value);
    } else {
      this.user.skills = this.user.skills.filter(s => s !== value);
    }
  }


 exportToExcel() {

    // Convert data
    const data = this.users.map(u => ({
      Name: u.name,
      Email: u.email,
      Age: u.age,
      Address: u.address,
      Gender: u.gender,
      Role: u.role,
      Skills: u.skills.join(', ') 
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(data);

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Users');

    // Download file
    XLSX.writeFile(workbook, 'users.xlsx');
  }



// Export to PDF
exportToPDF() {

  const doc = new jsPDF();

  // Table headers
  const headers = [['Name', 'Email', 'Age', 'Role', 'Gender', 'Skills']];

  // Table data
  const data = this.users.map(u => [
    u.name,
    u.email,
    u.age,
    u.role,
    u.gender,
    u.skills?.join(', ')
  ]);

  // Create table
  autoTable(doc, {
    head: headers,
    body: data
  });

  // Download PDF
  doc.save('users.pdf');
}











}
