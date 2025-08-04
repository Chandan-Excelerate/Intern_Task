
class EducationInfo {

  // Method to fill in education information
  // Accepts an object with keys: education, institution, and currentMajor
  fillEducationInfo({ education, institution, currentMajor }) {

    // Step 1: Click on the "Education" tab/button in the sidebar or navigation
    cy.wait(10000)
    cy.get(':nth-child(2) > .focus > .navi-text')// Waits up to 30 seconds for the element
      .should('be.visible') // Verifies that the element is visible
      .click(); // Clicks the Education tab

    // Step 2: Select the student's education level/status from a dropdown
    cy.wait(10000)
    cy.get('#validateStudentStatus')// Waits up to 10 seconds
      .select(education); // Selects the value passed as `education`

    // Step 3: Enter the name of the institution
    cy.get('#targetFocus > div.form > div > div:nth-child(3) > div > div.input-group.input-group-lg.input-group-solid', { timeout: 30000 })
      .type(institution); // Types in the institution name

    // Step 4: Type the current major and select from the dropdown suggestions
    cy.get('#validateMajor') // Gets the major input field
      .clear() // Clears any pre-filled text
      .type(currentMajor, { delay: 100 }); // Types the major with a delay for autocomplete to appear

    cy.get('mat-option') // Finds the dropdown options rendered
      .contains(currentMajor) // Looks for the option that matches the entered major
      .should('be.visible') // Ensures it's visible
      .click(); // Clicks to select the major

    // Step 5: Click the Submit button to save education info
    cy.get('#targetFocus > div:nth-child(3) > div > button.btn.btn-success.me-2.focus')
      .click(); // Submits the form
  }
}

// Export the class so it can be imported and reused
export default EducationInfo;
