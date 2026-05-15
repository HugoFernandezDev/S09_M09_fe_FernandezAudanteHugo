import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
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
  enrollmentForm: FormGroup;
  editMode = false;
  editingEnrollmentId: number | null = null;
  errorMsg = '';
  loadError = false;

  constructor(
    private fb: FormBuilder,
    private service: EnrollmentService,
    private courseService: CourseService
  ) {
    this.enrollmentForm = this.fb.group({
      name: new FormControl('', [Validators.required, Validators.minLength(3)]),
      course: new FormControl('', Validators.required),
      date: new FormControl('', Validators.required)
    });
  }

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

  save(): void {
    if (this.enrollmentForm.invalid) {
      this.enrollmentForm.markAllAsTouched();
      return;
    }

    this.errorMsg = '';
    const enrollment: Enrollment = this.enrollmentForm.getRawValue();

    if (this.editMode && this.editingEnrollmentId !== null) {
      this.service.update(this.editingEnrollmentId, enrollment).subscribe({
        next: () => {
          this.editMode = false;
          this.editingEnrollmentId = null;
          this.resetForm();
          this.load();
        },
        error: () => this.errorMsg = 'Error al actualizar la inscripción. Intenta de nuevo.'
      });
    } else {
      this.service.create(enrollment).subscribe({
        next: () => {
          this.resetForm();
          this.load();
        },
        error: () => this.errorMsg = 'Error al registrar la inscripción. Intenta de nuevo.'
      });
    }
  }

  edit(e: Enrollment): void {
    this.enrollmentForm.patchValue({
      name: e.name,
      course: e.course,
      date: e.date
    });
    this.editMode = true;
    this.editingEnrollmentId = e.id ?? null;
    this.errorMsg = '';
  }

  cancelEdit(): void {
    this.editMode = false;
    this.editingEnrollmentId = null;
    this.errorMsg = '';
    this.resetForm();
  }

  delete(id: number): void {
    this.service.delete(id).subscribe({
      next: () => this.load(),
      error: () => this.errorMsg = 'Error al eliminar la inscripción. Intenta de nuevo.'
    });
  }

  isControlInvalid(controlName: string): boolean {
    const control = this.enrollmentForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  isControlValid(controlName: string): boolean {
    const control = this.enrollmentForm.get(controlName);
    return !!control && control.valid && (control.touched || control.dirty);
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.enrollmentForm.get(controlName);
    return !!control && control.hasError(errorName) && (control.touched || control.dirty);
  }

  private resetForm(): void {
    this.enrollmentForm.reset({
      name: '',
      course: '',
      date: ''
    });
  }
}
