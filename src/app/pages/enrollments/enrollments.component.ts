import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Enrollment, EnrollmentService } from '../../services/enrollments.service';
import { CourseService, Course } from '../../services/course.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  templateUrl: './enrollments.component.html',
  styleUrl: './enrollments.component.css'
})
export class EnrollmentsComponent implements OnInit {

  enrollments: Enrollment[] = [];
  courses: Course[] = [];
  enrollment: Enrollment = { name: '', course: '', date: '' };
  editMode = false;
  errorMsg = '';
  loadError = false;

  constructor(
    private service: EnrollmentService,
    private courseService: CourseService
  ) {}

  ngOnInit(): void {
    this.loadCourses();
    this.load();
  }

  loadCourses(): void {
    this.courseService.getAll().subscribe({
      next: data => this.courses = data,
      error: () => this.courses = []
    });
  }

  load(): void {
    this.loadError = false;
    this.service.getAll().subscribe({
      next: data => this.enrollments = data,
      error: () => this.loadError = true
    });
  }

  save(form: NgForm): void {
    // Guard: mark all touched to reveal validation messages
    if (form.invalid) {
      Object.values(form.controls).forEach(c => c.markAsTouched());
      return;
    }

    this.errorMsg = '';

    if (this.editMode) {
      this.service.update(this.enrollment.id!, this.enrollment).subscribe({
        next: () => {
          this.editMode = false;
          this.resetForm(form);
          this.load();
        },
        error: () => this.errorMsg = 'Error al actualizar la inscripción. Intenta de nuevo.'
      });
    } else {
      this.service.create(this.enrollment).subscribe({
        next: () => {
          this.resetForm(form);
          this.load();
        },
        error: () => this.errorMsg = 'Error al registrar la inscripción. Intenta de nuevo.'
      });
    }
  }

  edit(e: Enrollment): void {
    this.enrollment = { ...e };
    this.editMode = true;
    this.errorMsg = '';
  }

  cancelEdit(form: NgForm): void {
    this.editMode = false;
    this.errorMsg = '';
    this.resetForm(form);
  }

  delete(id: number): void {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.errorMsg = 'Error al eliminar la inscripción. Intenta de nuevo.'
    });
  }

  private resetForm(form: NgForm): void {
    this.enrollment = { name: '', course: '', date: '' };
    form.resetForm(this.enrollment);
  }
}
