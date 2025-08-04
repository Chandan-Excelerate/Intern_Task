// Import the Login Page Object and Opportunity Apply Page Object
import LoginPage from "../../PageObjects/ExcelerateLogin.js";
import OpportunityApplyPage from "../../PageObjects/ApplyInfo.js";

describe("Apply to Opportunity Test Suite", () => {

  it("should login, apply to opportunity, and verify both UI and API response", () => {
    
    // Visit the login page
    cy.visit("https://dev.4excelerate.net/auth/login");

    // Intercept the API request made when applying to an opportunity
    cy.intercept('POST', '**/apply-opportunity**').as('applyOpportunityAPI');

    // Load login credentials from the fixture file
    cy.fixture("Excelerate").then((testData) => {

      // Create instances of the Page Objects
      const loginPage = new LoginPage();
      const opportunityPage = new OpportunityApplyPage();

      // Perform login using provided username and password
      loginPage.setUserName(testData.validUser.username);
      loginPage.setPassword(testData.validUser.password);
      loginPage.clickSubmit();

      // Click on the "Opportunities" tab from the dashboard
      opportunityPage.clickOnOpportunitiesTab();

      // Perform the "Apply to Opportunity" action
      opportunityPage.applyToOpportunity();

      // Wait for the API response and assert the status code is 200 (OK)
      cy.wait('@applyOpportunityAPI').its('response.statusCode').should('eq', 200);

      // Verify that the opportunity was successfully applied (UI verification)
      opportunityPage.verifyAppliedStatus();
    });
  });
});
