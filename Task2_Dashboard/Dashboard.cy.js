// Import Page Object Models
import Login from '../PageObjects/DashLogin.js';
import DashboardPage from '../PageObjects/Dashboard.js';

// Utility function to construct request headers with token
function getHeaders(token) {
  return {
    Authorization: `Bearer ${token}`,
    authentication: token,
  };
}

// Access Tokens for Different Modules
const tokens = {
  mySuccess: 'eyJraWQiOiI6...Gyaw',
  personalInfo: 'eyJraWQiOiI6...Gyaw',
  experience: 'eyJraWQiOiI6...Gyaw',
  opportunity: 'eyJraWQiOiI6...Gyaw',
  notifications: 'eyJraWQiOiI6...Gyaw'
};

// Test Suite
describe("Login and Dashboard API Verification", () => {

  const loginPage = new Login();

  beforeEach(() => {
    // Set viewport for mobile responsiveness
    cy.viewport('iphone-x');

    // Visit the login page
    cy.visit("https://dev.4excelerate.net/auth/login");

    // Load login credentials from fixture
    cy.fixture("Excelerate").then((data) => {
      loginPage.setUserName(data.validUser.username);
      loginPage.setPassword(data.validUser.password);
      loginPage.clickSubmit();
    });
  });

  it("1. Should verify UI elements on Dashboard (Mobile View)", () => {
    DashboardPage.getCheckUI();
  });

  it("2. Should validate Dashboard API response status", () => {
    // Intercept Dashboard API
    cy.intercept('GET', 'https://dev.4excelerate.net/dashboard').as('getDashboardAPI');

    // Wait for API response and assert status code
    cy.wait('@getDashboardAPI').then((interception) => {
      expect([200, 300, 304]).to.include(interception.response.statusCode);
    });
  });

  it("3. Should fetch valid MySuccess dashboard metrics", () => {
    cy.request({
      method: 'GET',
      url: 'https://dev.4excelerate.net:8081/api/v1/dashboard/mySuccess',
      headers: getHeaders(tokens.mySuccess),
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('message', 'success');

      const data = response.body.data.success;
      expect(data).to.include.all.keys(
        'totalActivities',
        'totalBadges',
        'totalScholarship',
        'totalSkillPoints',
        'graphData'
      );
    });
  });

  it("4. Should return correct personal profile information", () => {
    cy.request({
      method: 'GET',
      url: 'https://dev.4excelerate.net:8081/api/v1/profile/personalinfo',
      headers: getHeaders(tokens.personalInfo),
    }).then((response) => {
      expect(response.status).to.eq(200);

      const profile = response.body.data.success.profile;
      const userInfo = response.body.data.success.userInfo;

      expect(profile.given_name).to.eq("Chandan");
      expect(profile.family_name).to.eq("P");
      expect(userInfo.gender).to.eq("Male");
    });
  });
});
