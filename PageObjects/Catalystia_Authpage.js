class Login {
  clickLogin(username, password) {
    //Get Username Selector and Type Password
    cy.get("#kt_sign_in_form > div:nth-child(4) > input").type(username);
    //Get Password Selector and Type Password
    cy.get("#kt_sign_in_form > div:nth-child(5) > div.input-group > input").type(password);
    //Get Submit Button Selector
    cy.get("#kt_sign_in_submit").click();
  }
}

class Signout {
  clickSignout() {
    //After Login 
    //Get Setting Selector
    cy.get('.ms-1 > .btn').click();
    //Get Logout Button Selector
    cy.get('.ms-1 > .menu > :nth-child(6) > .menu-link').click({ force: true });
  }
}

export { Login, Signout };
