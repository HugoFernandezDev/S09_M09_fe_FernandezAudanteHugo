import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

import { EnrollmentsComponent } from './enrollments.component';
import { EnrollmentService } from '../../services/enrollments.service';
import { CourseService } from '../../services/course.service';

describe('EnrollmentsComponent', () => {
  let component: EnrollmentsComponent;
  let fixture: ComponentFixture<EnrollmentsComponent>;
  const enrollmentServiceMock = {
    getAll: jasmine.createSpy('getAll').and.returnValue(of([])),
    create: jasmine.createSpy('create').and.returnValue(of({})),
    update: jasmine.createSpy('update').and.returnValue(of({})),
    delete: jasmine.createSpy('delete').and.returnValue(of({}))
  };
  const courseServiceMock = {
    getAll: jasmine.createSpy('getAll').and.returnValue(of([]))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnrollmentsComponent],
      imports: [ReactiveFormsModule],
      providers: [
        { provide: EnrollmentService, useValue: enrollmentServiceMock },
        { provide: CourseService, useValue: courseServiceMock }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnrollmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
