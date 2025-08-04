describe('Iframe Video Play', () => {
  
  // Runs before each test case
  beforeEach(() => {
    // Intercept API call and assign alias for later reference
    cy.intercept(
      'GET',
      '/api/v1/universityPage/organization/Illinois%20Institute%20of%20Technology'
    ).as('getUniversityApiCall');
  });

  // Test case for checking video play functionality without login
  it('should play video on university page without login', () => {
    
    // Visit the external university page
    cy.visit('https://experience.globalshala.org/external/Illinois%20Institute%20of%20Technology');
    
    // Ensure the iframe with YouTube player is visible on the page
    cy.get("iframe[title='YouTube video player']")
      .should('be.visible')
      .then((iframe) => {
        
        // Wrap the iframe body to simulate actions inside it
        cy.wrap(iframe.contents().find('body')).as('iframeBody');
        
        // Wait for 10 seconds before performing any action (this is a longer wait, might be adjusted)
        cy.wait(10000);
        
        // Click on the iframe's body (play video)
        cy.get('@iframeBody').click();
        
        // Wait for another 10 seconds after the click action
        cy.wait(10000);
        
        // Click again to pause or toggle video playback
        cy.get('@iframeBody').click();
      });
  });

});
