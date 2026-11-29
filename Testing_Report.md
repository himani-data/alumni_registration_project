# Testing and Validation Report
## Alumni Registration Form

**Test environment:** Modern desktop browser; responsive checks at desktop, tablet and mobile viewport widths.  
**Execution note:** The cases below are the planned manual test cases. Execute them in your browser and update the Actual Result and Status columns before submitting. Do not report a test as passed until you have run it.

| ID | Test case / input | Expected result | Actual result | Status |
|---|---|---|---|---|
| TC-01 | Open index.html | Form and all sections display correctly | To be recorded | Pending |
| TC-02 | Submit with all required fields empty | Submission blocked; required-field messages appear | To be recorded | Pending |
| TC-03 | Enter a two-character full name | Name validation message appears | To be recorded | Pending |
| TC-04 | Enter a valid name with 3+ characters | Name field is accepted | To be recorded | Pending |
| TC-05 | Enter an invalid email such as name@ | Email validation message appears | To be recorded | Pending |
| TC-06 | Enter a valid email address | Email field is accepted | To be recorded | Pending |
| TC-07 | Enter a short or invalid mobile number | Contact validation message appears | To be recorded | Pending |
| TC-08 | Enter a valid 10-digit Indian mobile number | Contact field is accepted | To be recorded | Pending |
| TC-09 | Leave date of birth blank | Date validation message appears | To be recorded | Pending |
| TC-10 | Select a future date of birth | Future date is unavailable in picker and validation rejects it | To be recorded | Pending |
| TC-11 | Select a valid past date of birth | Date field is accepted | To be recorded | Pending |
| TC-12 | Leave passing year unselected | Passing-year validation message appears | To be recorded | Pending |
| TC-13 | Enter fewer than 2 characters in required text fields | Relevant validation message appears | To be recorded | Pending |
| TC-14 | Type 20 characters in feedback | Counter displays 20 / 300 | To be recorded | Pending |
| TC-15 | Enter 300 characters in feedback | Counter displays 300 / 300; text is accepted | To be recorded | Pending |
| TC-16 | Attempt to type beyond 300 characters | Textarea prevents additional characters | To be recorded | Pending |
| TC-17 | Complete all required fields with valid values and submit | Success message appears | To be recorded | Pending |
| TC-18 | Click Reset after entering data | Inputs clear, errors clear and counter returns to 0 / 300 | To be recorded | Pending |
| TC-19 | View page at tablet width | Layout remains readable without horizontal overflow | To be recorded | Pending |
| TC-20 | View page at mobile width | Fields stack into one column and buttons remain usable | To be recorded | Pending |
| TC-21 | Navigate using keyboard only | Inputs and buttons can be reached; focus is visible | To be recorded | Pending |
| TC-22 | Validate index.html using W3C Markup Validator | Review and resolve reported HTML errors | To be recorded | Pending |
| TC-23 | Validate styles.css using W3C CSS Validator | Review and resolve reported CSS errors | To be recorded | Pending |

### Manual validation checklist
1. Open `index.html` in a browser.
2. Run the positive and negative form tests above.
3. Test the page at desktop, tablet and mobile widths using browser developer tools.
4. Upload `index.html` to the W3C Markup Validator and `styles.css` to the W3C CSS Validator.
5. Record the actual observed result and mark each test Pass or Fail. Fix issues and repeat failed tests.
