class InterestInfo {
  fillInterestInfo() {
  // Click on the "Interest Info" tab (4th navigation item)
  cy.wait(10000)
  cy.get(':nth-child(4) > .focus > .navi-text')
    .should('be.visible')
    .click();

  // Wait for the page or section to fully load
  cy.wait(10000); // Avoid fixed waits if possible; consider waiting for a specific element or API

  // Check the "Interest Option 2"
  cy.wait(10000)
  cy.get('#my-interests-2',)
    .check({ force: true }) // `force: true` used if element might be hidden or overlapped
    .should('be.checked');

  // Click on the "Save" or "Submit" button
  cy.get('.btn-success > .indicator-label')
    .click();
}
}
export default InterestInfo;