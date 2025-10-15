import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';  // Import FormsModule for two-way data binding
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Register } from '../../models/register.model';
declare var $:any;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {

  constructor(private authService:AuthService, private router : Router){}

  newUser:Register={username:"",password:"",role:"",email:""}
 
  registerStatus = ""


  onRegister(): void{
    this.authService.register(this.newUser).subscribe(
    {
      next: response =>{
        this.newUser={username:"",password:"",role:"",email:""}
        $("#authModel").modal("hide")
        this.authService.setRegisterState(true);
       
      },

      error: error=>{
        this.registerStatus = error.error.message
      }
      

       // this.router.navigate(["/admin"])
    })

    
   
  
  }


}

