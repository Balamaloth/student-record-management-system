
import { Component, effect, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {
  readonly service = inject(StudentService);

  readonly form = inject(FormBuilder).nonNullable.group({
    fullName: ['', [Validators.required, Validators.pattern(/^\s*\S.*\S\s*$/)]],
    email: ['', [Validators.required, Validators.email]],
    course: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    age: [18, [Validators.required, Validators.min(16), Validators.max(100), Validators.pattern(/^\d+$/)]],
    gender: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  readonly fields = [
    { name: 'fullName', label: 'Full name', type: 'text', error: 'Enter a valid full name.' },
    { name: 'email', label: 'Email', type: 'email', error: 'Enter a valid email address.' },
    { name: 'course', label: 'Course', type: 'text', error: 'Enter a course.' },
    { name: 'age', label: 'Age', type: 'number', error: 'Enter age from 16 to 100.' },
    { name: 'gender', label: 'Gender', type: 'text', error: 'Enter gender.' },
    { name: 'phone', label: 'Phone', type: 'tel', error: 'Enter exactly 10 digits.' },
    { name: 'marks', label: 'Marks', type: 'number', error: 'Enter marks from 0 to 100.' },
  ] as const;

  constructor() {
    effect(() => {
      const student = this.service.editing();

      this.form.reset(student ?? {
        fullName: '',
        email: '',
        course: '',
        age: 18,
        gender: '',
        phone: '',
        marks: 0
      });
    });
  }

submit(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  this.service.save(this.form.getRawValue()).subscribe({
    next: () => {
      this.form.reset({
        fullName: '',
        email: '',
        course: '',
        age: 18,
        gender: '',
        phone: '',
        marks: 0
      });
    },
    error: (error) => {
      console.error('Student save failed:', error);
    }
  });
}

  reset(): void {
    this.service.editing.set(null);

    this.form.reset({
      fullName: '',
      email: '',
      course: '',
      age: 18,
      gender: '',
      phone: '',
      marks: 0
    });
  }
}
