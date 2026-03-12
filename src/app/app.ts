import { Component, signal, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('reactive-form');

  gerders = ['Male', 'Female', 'Not to Mention'];
  singupForm!: FormGroup;
  forbiddenUsername = ['Admin','John'];

  ngOnInit(): void {
    this.singupForm = new FormGroup({
      userData: new FormGroup({
        username: new FormControl(null, [Validators.required, this.forbiddenNames.bind(this)]),
        email: new FormControl(null, [Validators.required, Validators.email]),
      }),
      'gender': new FormControl('Male'),
    });
  }

  submitted = false;

  onSubmit() {
    this.submitted = true;

  }

  forbiddenNames(control:FormControl): { [s: string] : boolean} | null {
    if(control.value && this.forbiddenUsername.indexOf(control.value) !== -1) {
      return { nameIsForbidden: true}
    }
    return null;
  }
}
