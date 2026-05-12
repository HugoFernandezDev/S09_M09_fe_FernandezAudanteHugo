# Requirements Document

## Introduction

This feature converts the existing enrollment (matrícula) CRUD forms in the EduSmart Angular frontend to use Angular Template Driven Forms. The goal is to improve user experience by adding real-time validation feedback, visual field states, and controlled form submission — while preserving the existing REST API integration with the SQL Server backend at `http://localhost:8081/enrollments`.

The affected component is `EnrollmentsComponent`, which handles creating and editing enrollment records with three fields: full name, course, and enrollment date.

## Glossary

- **EnrollmentsComponent**: The Angular component at `src/app/pages/enrollments/` that manages the enrollment CRUD UI.
- **EnrollmentForm**: The Template Driven Form within `EnrollmentsComponent` that handles both registration and editing of enrollments.
- **EnrollmentService**: The Angular service at `src/app/services/enrollments.service.ts` that communicates with the REST API.
- **FormsModule**: The Angular module that enables Template Driven Forms (`ngForm`, `ngModel`, `ngSubmit`).
- **ControlState**: The Angular form control state properties (`touched`, `dirty`, `valid`, `invalid`) used to determine when to show validation feedback.
- **Touched**: A form field that has received focus and subsequently lost focus (blur event), or has been programmatically marked as touched.
- **REST API**: The backend HTTP API at `http://localhost:8081/enrollments` connected to SQL Server.
- **Create mode**: The default form state, used to register a new enrollment.
- **Edit mode**: The form state entered when the user clicks the Edit button on an existing enrollment row.

---

## Requirements

### Requirement 1: FormsModule Integration

**User Story:** As a developer, I want the Angular `FormsModule` to be properly imported, so that Template Driven Form directives are available throughout the application.

#### Acceptance Criteria

1. THE `AppModule` SHALL have `FormsModule` from `@angular/forms` listed in its `imports` array.
2. THE `<form>` element in `EnrollmentsComponent` SHALL declare a template reference variable bound to the `NgForm` directive (`#enrollmentForm="ngForm"`).
3. THE `<form>` element in `EnrollmentsComponent` SHALL handle submission via the `(ngSubmit)` event, passing the template reference variable as an argument to the component's save method.

---

### Requirement 2: Two-Way Data Binding with ngModel

**User Story:** As a developer, I want all form fields to use `ngModel` for two-way data binding, so that the component model stays in sync with the form inputs.

#### Acceptance Criteria

1. THE full name input field SHALL use two-way binding to `enrollment.name` and SHALL have `name="name"` set on the element.
2. THE course input field SHALL use two-way binding to `enrollment.course` and SHALL have `name="course"` set on the element.
3. THE date input field SHALL use two-way binding to `enrollment.date` and SHALL have `name="date"` set on the element.
4. WHEN the user clicks the Edit button for an existing enrollment, THE form SHALL display that enrollment's name, course, and date values in the corresponding input fields.
5. WHEN a form submission completes successfully, THE form SHALL reset all fields: the name and course fields to empty strings and the date field to an empty value.
6. WHEN the user clicks the Cancel button while in edit mode, THE form SHALL reset all fields to empty values and return to create mode.

---

### Requirement 3: Required Field Validation

**User Story:** As a user, I want to be notified when I leave a required field empty, so that I can complete the form correctly before submitting.

#### Acceptance Criteria

1. THE full name input field SHALL have the `required` attribute applied.
2. THE course input field SHALL have the `required` attribute applied.
3. THE date input field SHALL have the `required` attribute applied.
4. WHEN a required field is touched and its value is empty or contains only whitespace, THE form SHALL display an error message below that field stating the field is required.
5. WHEN a required field is touched and its value contains at least one non-whitespace character, THE form SHALL hide the required error message for that field.
6. WHEN the user attempts to submit the form while any required field is empty, THE form SHALL mark all controls as touched so that required error messages become visible on all empty fields.

---

### Requirement 4: Minimum Length Validation

**User Story:** As a user, I want to be informed when my input is too short, so that I provide meaningful data for the enrollment record.

#### Acceptance Criteria

1. THE full name input field SHALL have `minlength="3"` applied.
2. THE course input field SHALL have `minlength="3"` applied.
3. WHEN the full name field is touched and contains between 1 and 2 characters (inclusive), THE form SHALL display an error message below the field stating that a minimum of 3 characters is required.
4. WHEN the course field is touched and contains between 1 and 2 characters (inclusive), THE form SHALL display an error message below the field stating that a minimum of 3 characters is required.
5. WHEN a field's value reaches 3 or more characters, THE form SHALL hide the minimum length error message for that field.
6. WHEN a field is empty (0 characters), THE form SHALL display the required error message instead of the minimum length error message.

---

### Requirement 5: Visual Field State Feedback

**User Story:** As a user, I want to see visual cues on each field indicating whether my input is valid or invalid, so that I can quickly identify and correct errors.

#### Acceptance Criteria

1. IF a form field is touched and invalid, THEN THE form SHALL apply the CSS class `is-invalid` to that input element, rendering a red border of at least 2px.
2. IF a form field is touched and valid, THEN THE form SHALL apply the CSS class `is-valid` to that input element, rendering a green border of at least 2px.
3. WHILE a form field has not been touched, THE form SHALL apply neither `is-valid` nor `is-invalid` to that input element.
4. THE `EnrollmentsComponent` stylesheet SHALL define `is-valid` with a green border (at least 2px solid) and `is-invalid` with a red border (at least 2px solid).
5. WHEN the user submits an invalid form, THE form SHALL programmatically mark all controls as touched, causing `is-invalid` to appear on all fields that fail validation.

---

### Requirement 6: Submit Button Disable State

**User Story:** As a user, I want the submit button to be disabled when the form contains invalid data, so that I cannot accidentally submit incomplete or incorrect information.

#### Acceptance Criteria

1. IF at least one form field is empty or fails its validation rules, THEN THE submit button SHALL be rendered in a disabled state and SHALL NOT be clickable.
2. IF all form fields are non-empty and pass all validation rules, THEN THE submit button SHALL be rendered in an enabled state.
3. IF the form is in create mode (no enrollment is being edited), THEN THE submit button label SHALL read "Inscribirse".
4. IF the form is in edit mode (the user has clicked Edit on an existing enrollment), THEN THE submit button label SHALL read "Actualizar".

---

### Requirement 7: Form Submission and REST API Integration

**User Story:** As a user, I want the form to submit enrollment data to the backend API, so that records are persisted in the SQL Server database.

#### Acceptance Criteria

1. WHEN the user submits a valid form in create mode, THE `EnrollmentsComponent` SHALL call `EnrollmentService.create()` with the current enrollment model; on success, the new enrollment SHALL appear in the enrollment table and all form fields SHALL reset to empty.
2. WHEN the user submits a valid form in edit mode, THE `EnrollmentsComponent` SHALL call `EnrollmentService.update()` with the enrollment ID and updated model; on success, the updated record SHALL be reflected in the enrollment table, all form fields SHALL reset to empty, and the form SHALL return to create mode.
3. IF the form is invalid at submission time, THEN THE `EnrollmentsComponent` SHALL mark all controls as touched so that each invalid control displays its associated validation error message, and SHALL NOT call any service method.
4. WHEN the user clicks the Cancel button during edit mode, THE `EnrollmentsComponent` SHALL reset all form fields to empty, exit edit mode, and SHALL NOT call any service method.
5. IF `EnrollmentService.create()` or `EnrollmentService.update()` returns an error, THEN THE `EnrollmentsComponent` SHALL display an error message to the user, retain the current form field values, and SHALL NOT reload the enrollment list.

---

### Requirement 8: Enrollment List Display

**User Story:** As a user, I want to see all existing enrollments in a table, so that I can review, edit, or delete records.

#### Acceptance Criteria

1. THE `EnrollmentsComponent` SHALL display all enrollments retrieved from `EnrollmentService.getAll()` in a table with columns for name, course, date, and actions.
2. WHEN the component initializes, THE `EnrollmentsComponent` SHALL call `EnrollmentService.getAll()` to load and display the enrollment list.
3. WHEN the user clicks the Delete button for an enrollment, THE `EnrollmentsComponent` SHALL call `EnrollmentService.delete()` with that enrollment's ID; on success, the deleted record SHALL no longer appear in the table.
4. IF `EnrollmentService.delete()` returns an error, THEN THE `EnrollmentsComponent` SHALL display an error message and the enrollment SHALL remain visible in the table.
5. THE date column SHALL format each enrollment's date value using Angular's `date` pipe with the format `'dd/MM/yyyy'`.
6. IF the enrollment list is empty, THEN THE `EnrollmentsComponent` SHALL display a message indicating there are no enrollments registered.
7. IF `EnrollmentService.getAll()` returns an error, THEN THE `EnrollmentsComponent` SHALL display an error message in place of the table.
