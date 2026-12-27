
import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Student } from '../models/student';

const API_URL =
  'https://student-record-management-system-2ug5.onrender.com/api/students';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);

  readonly students = signal<Student[]>([]);
  readonly query = signal('');
  readonly editing = signal<Student | null>(null);
  readonly toast = signal<{ text: string; error: boolean } | null>(null);
  readonly activity = signal<string[]>([]);
  readonly loading = signal(false);

  private timer?: ReturnType<typeof setTimeout>;

  loadStudents(): void {
    this.loading.set(true);

    this.http.get<Student[]>(API_URL).subscribe({
      next: (data) => {
        this.students.set(data);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.notify(
          error.status === 0
            ? 'Cannot connect to backend. Check Spring Boot.'
            : 'Could not load students.',
          true
        );
      }
    });
  }

  save(data: Omit<Student, 'id' | 'createdAt'>): Observable<Student> {
    const id = this.editing()?.id;

    const clean = {
      ...data,
      fullName: data.fullName.trim(),
      course: data.course.trim(),
      email: data.email.trim().toLowerCase()
    };

    const request = id === undefined
      ? this.http.post<Student>(API_URL, clean)
      : this.http.put<Student>(`${API_URL}/${id}`, clean);

    return request.pipe(
      tap({
        next: (savedStudent) => {
          if (id === undefined) {
            this.students.update(list => [...list, savedStudent]);
            this.notify(`${savedStudent.fullName} added`);
          } else {
            this.students.update(list =>
              list.map(s => s.id === id ? savedStudent : s)
            );
            this.editing.set(null);
            this.notify(`${savedStudent.fullName} updated`);
          }
        },
        error: (error) =>
          this.notify(
            error.status === 409
              ? 'That email is already registered.'
              : 'Could not save student.',
            true
          )
      })
    );
  }

  delete(student: Student): void {
    this.http.delete(`${API_URL}/${student.id}`).subscribe({
      next: () => {
        this.students.update(list =>
          list.filter(s => s.id !== student.id)
        );

        if (this.editing()?.id === student.id) {
          this.editing.set(null);
        }

        this.notify(`${student.fullName} deleted`);
      },
      error: () => {
        this.notify('Could not delete student.', true);
      }
    });
  }

  private notify(text: string, error = false): void {
    this.toast.set({ text, error });

    this.activity.update(a => [text, ...a].slice(0, 5));

    clearTimeout(this.timer);

    this.timer = setTimeout(() => {
      this.toast.set(null);
    }, 3000);
  }
}
