class Login
{
    setUserName(username)
    {
        cy.get("#email").type(username);
    }
    setPassword(password)
    {
        cy.get("#password").type(password);
    }
    clickSubmit()
    {
        cy.get("#kt_login_signin_submit").click()
    }
}
export default Login;