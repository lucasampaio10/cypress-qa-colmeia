class ColmeiaFormsPage {
  get titulo()        { return cy.contains(/colmeia forms/i) }
  get menuItem()      { return cy.contains('a, li, [role="menuitem"]', /colmeia forms/i) }
  get conteudo()      { return cy.get('main, [class*="content"], [class*="page"]') }

  visit() {
    cy.visit('/dashboard/campanha/colmeia-forms')
  }

  navigateFromSidebar() {
    cy.contains(/colmeia forms/i).click()
  }
}

export default new ColmeiaFormsPage()
