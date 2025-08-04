
class PersonalInfo {
  
  // Define a method to fill the personal information form
  fillPersonalInfo({ dateOfBirth, gender, phone, address1, city, state, zipCode }) {
    
    // Step 1: Click on the profile icon/button to open the personal info form
    cy.wait(10000)
    cy.get('.btn > .d-flex')  
      .should('be.visible')                       // Ensure the element is visible
      .scrollIntoView()                           // Scroll to the element if not in view
      .click();                                   // Click to open the profile section

    // Step 2: Fill the Date of Birth field
    cy.get('#DOB')                                // Locate the DOB input field
      .clear()                                    // Clear existing value
      .type(dateOfBirth);                         // Enter the new date of birth

    // Step 3: Select Gender from dropdown
    cy.get('#select_gender')                      // Locate the gender dropdown
      .select(gender);                            // Select the provided gender

    // Step 4: Enter Phone Number
    cy.get('.phone-number-padding')               // Locate the phone number input field
      .clear()                                    // Clear existing value
      .type(phone);                               // Enter the new phone number

    // Step 5: Enter Address Line 1
    cy.get('#validateAddressLine1')               // Locate the address1 input field
      .clear()                                    // Clear existing value
      .type(address1);                            // Enter the new address

    // Step 6: Enter City
    cy.get('#validateCity')                       // Locate the city input field
      .clear()                                    // Clear existing value
      .type(city);                                // Enter the new city

    // Step 7: Enter State
    cy.get('#validateState')                      // Locate the state input field
      .clear()                                    // Clear existing value
      .type(state);                               // Enter the new state

    // Step 8: Enter Zip Code
    cy.get('#validateZipCode')                    // Locate the zip code input field
      .clear()                                    // Clear existing value
      .type(zipCode);                             // Enter the new zip code

    // Step 9: Click the Submit button to save the form
    cy.get('.btn-success > .indicator-label')     // Locate the submit button
      .click();                                   // Click to submit the personal info form
  }
}

// Export the class for use in test files
export default PersonalInfo;
