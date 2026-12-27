import { Component, computed, inject, signal } from '@angular/core';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  readonly service = inject(StudentService);

  readonly sort = signal<'id' | 'fullName' | 'age'>('id');
  readonly page = signal(0);
  readonly viewing = signal<Student | null>(null);
  readonly deleting = signal<Student | null>(null);

  readonly filtered = computed(() => {
    const q = this.service.query().trim().toLowerCase();
    const key = this.sort();

    return this.service.students()
      .filter(s =>
        [s.fullName, s.email, s.course].some(v => v.toLowerCase().includes(q))
      )
      .sort((a, b) =>
        key === 'fullName'
          ? a.fullName.localeCompare(b.fullName)
          : a[key] - b[key]
      );
  });

  readonly pages = computed(() =>
    Math.max(1, Math.ceil(this.filtered().length / 5))
  );

  readonly current = computed(() =>
    Math.min(this.page(), this.pages() - 1)
  );

  readonly rows = computed(() =>
    this.filtered().slice(this.current() * 5, this.current() * 5 + 5)
  );

  edit(s: Student): void {
    this.service.editing.set({ ...s });

    setTimeout(() => {
      document.querySelector('app-student-form')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 0);
  }

  confirmDelete(s: Student): void {
    this.service.delete(s);
    this.deleting.set(null);
  }
}

