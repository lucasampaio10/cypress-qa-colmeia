class LoginPage {
  // Seletores
  get emailInput()      { return cy.get('input[type="email"], input[name="email"], input[placeholder*="mail" i]') }
  get passwordInput()   { return cy.get('input[type="password"]') }
  get submitButton()    { return cy.get('button[type="submit"], button').contains(/entrar/i) }
  get errorMessage()    { return cy.get('[class*="error"], [class*="alert"], [role="alert"]') }
  get forgotPassword()  { return cy.contains(/esqueceu/i) }

  visit() {
    cy.visit('/')
  }

  fillEmail(email) {
    this.emailInput.clear().type(email)
  }

  fillPassword(password) {
    this.passwordInput.clear().type(password)
  }

  submit() {
    this.submitButton.click()
  }

  login(email, password) {
    this.fillEmail(email)
    this.fillPassword(password)
    this.submit()
  }

  loginAndContinue(email, password) {
    this.login(email, password)
    cy.contains(/continuar/i, { timeout: 5000 }).click()
  }
}

export default new LoginPage()
