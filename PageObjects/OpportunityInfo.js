
class OpportunityInfo {

  // Method to fill in opportunity information
  fillOpportunityInfo() {

    // Step 1: Wait for page elements to load (replace with dynamic wait if possible)
    cy.wait(10000); // Hard-coded wait – ideally should be replaced with a proper wait condition

    // Step 2: Click on the "Opportunity Info" tab in the sidebar or navigation
    cy.get(':nth-child(3) > .focus > .navi-text') // Selects the third item in the navigation
      .should('be.visible') // Ensures the element is visible
      .click(); // Clicks the Opportunity Info tab

    // Step 3: Select the first available opportunity (checkbox with ID 'sponsor-0')
    cy.get('#sponsor-0') // Targets the checkbox input for the first sponsor opportunity
      .check() // Checks the checkbox
      .should('be.checked'); // Verifies that the checkbox is actually selected

    // Step 4: Click the Submit button to save the selected opportunity
    cy.get('#targetFocus > div:nth-child(3) > div > button.btn.btn-success.me-2.focus') // Finds the submit button using a long selector
      .click(); // Clicks the button to submit the form
  }
}

// Export the class so it can be reused in test scripts
export default OpportunityInfo;
