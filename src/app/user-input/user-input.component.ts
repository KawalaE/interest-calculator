import { Component, inject, signal } from '@angular/core';
import { InvestmentService } from '../investment.service';

@Component({
  selector: 'app-user-input',
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  private investmentService = inject(InvestmentService);
  
  protected initialInvestment = signal('0');
  protected annualInvestment = signal('0');
  protected expectedReturn = signal('5');
  protected duration = signal('0');

  onSubmit(){
    this.investmentService.calculateInvestmentResults( {
      initialInvestment : +this.initialInvestment(),
      annualInvestment: +this.annualInvestment(),
      expectedReturn: +this.expectedReturn(), 
      duration: +this.duration(), 
    });

    this.initialInvestment.set('0');
    this.annualInvestment.set('0');
    this.expectedReturn.set('5');
    this.duration.set('10')
  }
}
