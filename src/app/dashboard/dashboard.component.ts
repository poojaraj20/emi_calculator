import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  loanAmount: number = 0;
  interestRate: number = 0;
  tenure: number = 0;

  showResult: boolean = false; // flag to show results after button click

  // getters for calculations
  get monthlyEMI(): number {
    const r = this.interestRate / (12 * 100);
    const n = this.tenure * 12;
    return Math.round((this.loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1));
  }

  get totalPayment(): number {
    return this.monthlyEMI * this.tenure * 12;
  }

  get totalInterest(): number {
    return this.totalPayment - this.loanAmount;
  }

  calculate(): void {
    if (this.loanAmount > 0 && this.interestRate > 0 && this.tenure > 0) {
      this.showResult = true; // show results only when button is clicked
    } else {
      alert('Please enter valid inputs');
      this.showResult = false;
    }
  }
}
