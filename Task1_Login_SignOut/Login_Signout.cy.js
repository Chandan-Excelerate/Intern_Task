
// Import the Login and Signout page object classes
import { Login, Signout } from "../../PageObjects/Catalystia_AuthPage.js";

describe("Login and Signout Flow", () => {
  // Create instances of page object classes
  const login = new Login();
  const signout = new Signout();

  // Runs before each test - visits the login URL
  beforeEach(() => {
    cy.visit("https://dev.4excelerate.net:82/auth/login");
  });

  it("should login and sign out successfully with valid credentials", () => {
    // Load test data from fixture file
    cy.fixture("Excelerate").then((data) => {
      // Perform login using valid credentials
      login.clickLogin(data.validUser.username, data.validUser.password);

      // Wait for page load / dashboard
      cy.wait(10000);

      // Assert that user is redirected away from login page
      cy.url().should("not.include", "/auth/login");

      // Perform signout
      signout.clickSignout();

      // Assert that user is redirected back to login page
      cy.url().should("include", "/auth/login");
    });
  });

  it("should show validation errors for empty username and password", () => {
    // Click login button without entering credentials
    cy.get("#kt_sign_in_submit").click();

    // Check validation error messages for username
    cy.get(':nth-child(4) > :nth-child(3) > .fv-help-block > span').should("be.visible");

    // Check validation error messages for password
    cy.get(':nth-child(5) > :nth-child(3) > .fv-help-block > span').should("be.visible");
  });

  it("should not login with invalid credentials", () => {
    cy.fixture("Excelerate").then((data) => {
      // Try login with invalid username/password
      login.clickLogin(data.invalidUser.username, data.invalidUser.password);

      // Assert still on login page (login failed)
      cy.url().should("include", "/auth/login");
    });
  });

  it("should not login with Second invalid credentials", () => {
    cy.fixture("Excelerate").then((data) => {
      // Try login with another invalid user
      login.clickLogin(data.Second_invalidUser.username, data.Second_invalidUser.password);

      // Assert login fails
      cy.url().should("include", "/auth/login");
    });  
  });
});

