# Software Requirements Specification (SRS)
## Alumni Registration Form

### 1. Purpose
The application is a responsive, browser-based alumni registration form. It collects personal, academic, professional and optional feedback information and validates entries before displaying a confirmation message.

### 2. Scope
The deliverable is a front-end demonstration built with HTML5, CSS3 and vanilla JavaScript. It does not connect to a database or transmit personal information to a server.

### 3. Functional requirements
- FR-01: Display fields for full name, email, contact number, date of birth, passing year, course/department, designation, organization and current location.
- FR-02: Mark required fields and associate each control with a descriptive label.
- FR-03: Provide an optional feedback textarea limited to 300 characters.
- FR-04: Update a live character counter as feedback is entered or deleted.
- FR-05: Reject blank required fields.
- FR-06: Require a full name of at least 3 characters and at least 2 characters for course, designation, organization and location.
- FR-07: Validate email address format.
- FR-08: Validate a 10-digit Indian mobile number, optionally prefixed by +91.
- FR-09: Require a valid date of birth that is not in the future.
- FR-10: Populate passing-year options from 1950 through the current year.
- FR-11: Display field-level error messages and a form-level status message.
- FR-12: Display a success confirmation after all validations pass.
- FR-13: Reset all fields, validation messages and the feedback counter.

### 4. Non-functional requirements
- NFR-01: Responsive layout for desktop, tablet and mobile screens.
- NFR-02: Semantic HTML elements including header, main, section, form, fieldset, legend and footer.
- NFR-03: Every form control has an associated label.
- NFR-04: Keyboard focus is visible and status messages use accessible live regions.
- NFR-05: Use readable names, consistent indentation and separate HTML, CSS and JavaScript files.
- NFR-06: The page should work in a modern browser without external libraries.

### 5. Input specifications
| Field | Type | Requirement / validation |
|---|---|---|
| Full name | Text | Required; 3–70 characters |
| Email | Email | Required; valid email format |
| Contact number | Telephone | Required; 10-digit Indian mobile number; optional +91 |
| Date of birth | Date | Required; valid date and not in the future |
| Passing year | Select | Required; 1950 through current year |
| Course / department | Text | Required; minimum 2 characters |
| Current designation | Text | Required; minimum 2 characters |
| Organization | Text | Required; minimum 2 characters |
| Current location | Text | Required; minimum 2 characters |
| Feedback | Textarea | Optional; maximum 300 characters |

### 6. User interface
The interface uses grouped fieldsets, clear labels, consistent spacing, focus states, invalid-field styling, submit/reset controls and a responsive two-column layout that becomes one column on narrow screens.

### 7. Constraints
This is a client-side academic prototype. A successful message means that the browser-side checks passed; it does not mean that a record has been stored or sent to an institution. Production deployment would require a secure backend, privacy notice and data-protection controls.
