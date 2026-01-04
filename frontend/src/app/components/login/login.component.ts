import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  message: string = '';

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
  }


  submit() {
    this.authService.login(this.loginForm.value).subscribe({
      next: (res) => {
        this.message = 'Login successful!';
        this.loginForm.reset();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.message = err.error?.message || 'Invalid credentials';
      }
    });
  }

}
