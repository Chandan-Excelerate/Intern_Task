// // Import all required Page Object classes
import LoginPage from "../PageObjects/ExcelerateLogin.js";
import PersonalInfoPage from "../PageObjects/PersonalInfo.js";
import EducationInfoPage from "../PageObjects/EducationInfo.js";
import OpportunityInfoPage from "../PageObjects/OpportunityInfo.js";
import InterestInfoPage from "../PageObjects/InterestInfo.js";

// Test suite to verify login and profile update functionality
describe("Login and Update Profile Flow", () => {

  // Single test case for end-to-end profile update after login
  it("should log in and successfully update profile information", () => {

    // Visit the login page of the application
    cy.visit("https://dev.4excelerate.net/auth/login");

    // Load test data from the fixture file 'Excelerate.json'
    cy.fixture("Excelerate").then((data) => {

      // Create object instances of each Page Object class
      const loginPage = new LoginPage();
      const personalInfoPage = new PersonalInfoPage();
      const educationInfoPage = new EducationInfoPage();
      const opportunityInfoPage = new OpportunityInfoPage();
      const interestInfoPage = new InterestInfoPage();

      // Step 1: Login using valid credentials
      loginPage.setUserName(data.validUser.username); // Enter username
      loginPage.setPassword(data.validUser.password); // Enter password
      loginPage.clickSubmit();                        // Click the login button

      // Step 2: Fill out Personal Information section
      personalInfoPage.fillPersonalInfo({
        dateOfBirth: data.PI.DateOfBirth,
        gender: data.PI.Gender,
        phone: data.PI.Phone,
        address1: data.PI.Address1,
        city: data.PI.City,
        state: data.PI.State,
        zipCode: data.PI.ZipCode
      });

      // Step 3: Fill out Education Information section
      educationInfoPage.fillEducationInfo({
        education: data.EI.education,
        institution: data.EI.Institution,
        currentMajor: data.EI.CurrentMajor
      });

      // Step 4: Select an Opportunity
      opportunityInfoPage.fillOpportunityInfo();

      // Step 5: Select Interests
      interestInfoPage.fillInterestInfo();

    });
  });
});
