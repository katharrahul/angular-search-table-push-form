import 'zone.js';
import { Component, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <form [formGroup]="myForm" (ngSubmit)=submit()>
    <input formControlName="name" type="text" placeholder="name">
    <br>
    <input formControlName="email" type="text" placeholder="email">
    <br>
    <button type="submit">Submit</button>
    </form>
    <br>
    
    <input type="text" [(ngModel)]="search" (keyup)="filterTable()" placeholder="search user data">
    <br>
    <table border>
      <thead>
        <tr>  
          <th>Name</th>
          <th>email</th>
          <th>edit</th>
          <th>delete</th>
        </tr>
      </thead>
      <tbody>
          <tr *ngFor="let data of filteredUsers">
            <td>{{data.name}}</td>
            <td>{{data.email}}</td>
            <td (click)="edit(data)">edit</td>
            <td (click)="delete(data)">delete</td>
          </tr>
      </tbody>
  </table>
  `,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class App {
  myForm!: FormGroup;
  userData: any[] = [];
  search: string = '';
  name = 'Angular';
  filteredUsers: any[] = [];
  constructor(private fb: FormBuilder) {
    this.myForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
    });
  }
  submit() {
    if (this.myForm.valid) {
      console.log(this.myForm.value);
      this.userData.push(this.myForm.value);
      this.filteredUsers.push(this.myForm.value);
      localStorage.setItem('userData', JSON.stringify(this.userData));
      console.log(this.userData);
      this.myForm.reset();
    }
  }

  edit(data: any) {
    console.log('take id', data);
  }

  delete(data: any) {
    console.log('take id', data);
    const selectedUser = data.name;
    this.filteredUsers = this.filteredUsers.filter(
      (user) => user.name !== selectedUser
    );
    console.log(this.userData);
  }

  filterTable() {
    // this.filteredUsers = [...this.userData];
    console.log(this.search);
    const term = this.search.toLowerCase();
    this.filteredUsers = this.userData.filter((user) =>
      Object.values(user).some((val: any) =>
        val.toString().toLowerCase().includes(term)
      )
    );
  }
}

bootstrapApplication(App);
