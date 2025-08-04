
// Personal Info Class
class PersonalInfo {
  // Method to fill and submit the personal information form
  fill({ dateOfBirth, gender, phone, address1, city, state, zipCode }) {
    cy.wait(10000)
    cy.get('.btn > .d-flex')      // Locate and wait for the profile button

      .should('be.visible')                           // Ensure the profile button is visible
      .click();                                       // Click the profile button
    cy.wait(10000)
  //cy.get('#DOB').clear().type(dateOfBirth);         // Clear and enter Date of Birth
  //cy.get('#select_gender').select(gender);          // Select Gender from dropdown
    cy.get('.phone-number-padding').clear().type(phone);     // Clear and enter Phone Number
    cy.get('#validateAddressLine1').clear().type(address1);  // Clear and enter Address Line 1
    cy.get('#validateCity').clear().type(city);               // Clear and enter City
    cy.get('#validateState').clear().type(state);             // Clear and enter State
    cy.get('#validateZipCode').clear().type(zipCode);         // Clear and enter Zip Code

    cy.get('.btn-success > .indicator-label').click();        // Click the Save/Submit button
  }
}

// Education Info Class
class EducationInfo {
  // Method to fill and submit the education information form
  fill({ education, institution, currentMajor }) {
    cy.get(':nth-child(2) > .focus > .navi-text') // Locate the Education tab
      .should('be.visible')                           // Wait until the tab is visible
      .click();                                       // Click the Education tab
    cy.wait(10000)
    cy.get('#validateStudentStatus')     // Locate the education status dropdown
      .select(education);                                   // Select the appropriate education status

    cy.get('#targetFocus > div.form > div > div:nth-child(3) > div > div.input-group.input-group-lg.input-group-solid', { timeout: 30000 })
      .type(institution);                                   // Type the institution name

    cy.get('#validateMajor')                                // Locate the major input
      .clear()                                               // Clear any existing text
      .type(currentMajor, { delay: 100 });                  // Type the major with slight delay for autocomplete

    cy.get('mat-option')                                    // Locate dropdown options
      .contains(currentMajor)                               // Match the typed major
      .should('be.visible')                                 // Ensure it's visible
      .click();                                             // Select the matched option

    cy.get('#targetFocus > div:nth-child(3) > div > button.btn.btn-success.me-2.focus')
      .click();                                             // Click the Save/Submit button
  }
}

// Opportunity Info Class
class OpportunityInfo {
  // Method to select an opportunity and submit
  fill() {
    cy.get(':nth-child(3) > .focus > .navi-text')  // Locate the Opportunity tab
      .should('be.visible')                             // Ensure it’s visible
      .click();                                         // Click to open the Opportunity section

    cy.get('#sponsor-0')                                // Locate the first sponsor checkbox
      .check()                                          // Check/select it
      .should('be.checked');                            // Verify it is checked

    cy.get('#targetFocus > div:nth-child(3) > div > button.btn.btn-success.me-2.focus')
      .click();                                         // Click the Submit button
  }
}

// Interest Info Class
class InterestInfo {
  // Method to select an interest and submit
  fill() {
    cy.get(':nth-child(4) > .focus > .navi-text')  // Locate the Interest tab
      .should('be.visible')                           // Ensure it's visible
      .click();                                       // Click the tab

    cy.wait(1000);                                    // Wait for 10 seconds (for UI readiness – consider using dynamic waits)

    cy.get('#my-interests-2')      // Locate a specific interest checkbox
      .check({ force: true })                          // Force check it even if hidden
      .should('be.checked');                           // Verify it is checked

    cy.get('#targetFocus > form > div > div > div.mt-10 > div > button.btn.btn-success.me-2.focus')
      .click();                                        // Click the Submit button
  }
}

// Export all classes so they can be imported in test scripts
export {PersonalInfo, EducationInfo, OpportunityInfo, InterestInfo };
