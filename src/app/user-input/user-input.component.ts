import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface FormData {
  initialInvestment: string,
  annualInvestment: string,
  expectedReturn: string, 
  duration: string, 
}

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
  protected initialInvestment = '0';
  protected annualInvestment = '0';
  protected expectedReturn = '5';
  protected duration = '0';

  private formData : FormData = {
    initialInvestment: "",
    annualInvestment: "",
    expectedReturn: "", 
    duration: "", 
  }

  onSubmit(){
    this.formData = {
      initialInvestment : this.initialInvestment,
      annualInvestment: this.annualInvestment,
      expectedReturn: this.expectedReturn, 
      duration: this.duration, 
    }
    console.log(this.formData)
  }
}
