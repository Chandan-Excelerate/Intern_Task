class DashboardPage {
  visitDashboard() {
    cy.visit('https://dev.4excelerate.net/dashboard');
  }
  interceptDashboardAPI() {
    cy.intercept('GET', '**/dashboard**').as('dashboardAPI');
  }

getCheckUI(){
  return cy.get('#kt_subheader').should('be.visible');
  return cy.get('#kt_header_mobile > .d-flex > :nth-child(2)').should('be.visible')
  return cy.get('#kt_aside_mobile_toggle').should('be.visible')
  return cy.get('app-mixed-widget1 > .card > .card-header > .card-title').should('be.visible')
  return cy.get('section > .gutter-b > .card > .card-header').should('be.visible')
  return cy.get('app-lists-widget3 > .card > .card-header > .card-title').should('be.visible')
  return cy.get('[href="https://4excelerate.s3.ap-south-1.amazonaws.com/Excelerate+Privacy+Policy+Edited.pdf"]').should('be.visible')
  return cy.get('.underline-on-hover').should('be.visible')
  return cy.get('.order-2 > .focus').should('be.visible')
  return cy.get('app-mixed-widget1 span.d-block.my-2.h1').should('be.visible')
}
  


}

export default new DashboardPage()
