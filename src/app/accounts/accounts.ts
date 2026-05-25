import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './accounts.html',
  styleUrl: './accounts.css'
})
export class Accounts {

  mobileNumber: string = '';
  accountData: any = null;
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  fetchAccounts() {
    const url = `http://localhost:8080/api/fetchAccounts?mobileNumber=${this.mobileNumber}`;

    this.http.get(url).subscribe({
      next: (response) => {
        this.accountData = response;
        this.errorMessage = '';
      },
      error: (error) => {
        this.accountData = null;
        this.errorMessage = 'Error fetching account details';
        console.error(error);
      }
    });
  }
}