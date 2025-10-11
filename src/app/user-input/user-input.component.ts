import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import InvestmentInput from '../investment-input.model';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  calculate = output<InvestmentInput>()
  
  protected initialInvestment = signal('0');
  protected annualInvestment = signal('0');
  protected expectedReturn = signal('5');
  protected duration = signal('0');

  onSubmit(){
    this.calculate.emit( {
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
