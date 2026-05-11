// cypress/support/commands.js

import dados from '../fixtures/dados.json'

/**
 * Realiza login com credenciais válidas e armazena a sessão
 */
Cypress.Commands.add('loginComoQA', () => {
  cy.session('qa-session', () => {
    cy.visit('/')
    cy.get('input[type="email"], input[name="email"]').type(dados.validUser.email)
    cy.get('input[type="password"]').type(dados.validUser.password)
    cy.get('button[type="submit"], button').contains(/entrar/i).click()
    cy.contains(/continuar/i, { timeout: 5000 }).click()
    cy.url().should('not.include', 'login')
  })
})

/**
 * Garante que não existe um banco com o nome informado (cleanup)
 */
Cypress.Commands.add('limparBancoPorNome', (nome) => {
  cy.contains(nome).then(($el) => {
    if ($el.length) {
      cy.wrap($el).closest('tr, [class*="row"], [class*="item"]').within(() => {
        cy.get('button, [class*="action"], [class*="menu"]').last().click()
      })
      cy.contains(/excluir|deletar|remover/i).click()
    }
  }).catch(() => {
    // Não existe — ok
  })
})
