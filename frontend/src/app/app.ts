import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth/auth.service';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';
import { StudentService } from './services/student';

@Component({
  selector: 'app-dashboard',
  imports: [DatePipe, StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly service = inject(StudentService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly view = signal('Dashboard');
  readonly collapsed = signal(false);
  readonly bell = signal(false);
  readonly today = new Date();
  readonly nav = [
    ['Dashboard', '🎓'],
    ['Students', '👥'],
    ['About', 'ℹ️']
  ];

  readonly stats = computed(() => {
    const all = this.service.students();
    const month = this.today.toISOString().slice(0, 7);

    return [
      { icon: '👥', label: 'Total students', value: all.length },
      { icon: '📘', label: 'Total courses', value: new Set(all.map(s => s.course.toLowerCase())).size },
      { icon: '🗓️', label: 'Added this month', value: all.filter(s => s.createdAt?.startsWith(month)).length },
      { icon: '🎂', label: 'Average age', value: all.length ? all.reduce((t, s) => t + s.age, 0) / all.length : 0 },
    ];
  });

  constructor() {
    this.service.loadStudents();
  }

  search(text: string): void {
    this.service.query.set(text);

    if (text && this.view() === 'About') {
      this.view.set('Students');
    }
  }

  logout(): void {
    this.auth.logout();
    this.service.students.set([]);
    this.service.query.set('');
    this.service.editing.set(null);
    void this.router.navigate(['/login']);
  }
}