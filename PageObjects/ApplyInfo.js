class ApplyInfo {

  // Clicks on the "Opportunities" tab in the sidebar
  clickOnOpportunitiesTab() {
    cy.wait(10000)
    cy.get('#kt_aside_close_btn > ul:nth-child(3) > li:nth-child(1) > a').click();
  }

  // Applies to the first opportunity in the list
  applyToFirstOpportunity() {
    // Scroll to and click the "Apply Now" button
    cy.get(
      '#kt_content > div > div > app-projects > app-opportunities > div.mt-custom.d-flex.flex-column-fluid > div > div.ng-star-inserted > div > app-generic-panel > div > div:nth-child(2) > div > div.card-footer.d-flex.flex-column.custom-content-align > div.d-flex.justify-content-between.align-items-center.flex-wrap > div:nth-child(1) > div:nth-child(1) > button'
    ).scrollIntoView().click();

    // Select a value from the dropdown field
    //How were you introduced to this opportunity?
    cy.wait(10000)
    cy.get('#selectField').select("Social Media");

    // Enter some text into the input field
    //Why do you want to apply for this Internship? 
    cy.get('#inputField').type('abc');

    // Check the required agreement checkbox
    cy.get('input[type="checkbox"][required]').check();

    // Click on the "Next" button
    cy.wait(10000)
    cy.get(
      'button.focus.btn.btn-primary.font-weight-bold.text-uppercase.px-9.py-4.ng-star-inserted'
    ).click();

    // Click on the "Submit" or "Confirm" button
    cy.wait(10000)
    cy.get(
      '#kt_wizard_v1 > div.row.justify-content-center.my-10.my-lg-15 > div > form > div.d-flex.justify-content-between.border-top.flex-wrap.pt-10.w-100.ng-star-inserted > div:nth-child(2) > button.focus.btn.btn-success.font-weight-bold.text-uppercase.px-9.py-4'
    ).click();
  }

  // Verifies that the opportunity was successfully applied
  verifyAppliedStatus() {
    cy.wait(10000)
    // Check for the presence of the "Applied" tab or status label
    cy.get('#mat-tab-label-1-1').should('exist');
  }
}

export default ApplyInfo;
