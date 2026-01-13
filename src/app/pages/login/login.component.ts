import { Component} from '@angular/core';
import { FormsModule } from '@angular/forms';;
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class loginComponent {
  user={ email: '', password:''};
  constructor(private router:Router){}
  saveLoginform(userVal:string){
    if((this.user.email==="Admin") &&(this.user.password==='123') ){
      this.router.navigateByUrl('/landPages');
    }
    else
    {
       alert("Something went wrong");
    }
  }
}
