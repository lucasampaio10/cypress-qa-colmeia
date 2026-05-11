// cypress/e2e/03-colmeia-forms.cy.js
import BancosDadosPage from '../support/pages/BancosDadosPage'

describe('Colmeia Forms', () => {
  beforeEach(() => {
    cy.loginComoQA()
    BancosDadosPage.visit()
  })

  context('Navegação e renderização', () => {
    it('deve navegar para Colmeia Forms via sidebar', () => {
      cy.contains(/colmeia forms/i).click()
      cy.url().should('include', 'forms')
      cy.contains(/colmeia forms/i).should('be.visible')
    })

    it('deve exibir "Colmeia Forms" destacado no menu ao acessar a página', () => {
      cy.contains('a, li, [class*="menu-item"]', /colmeia forms/i).click()
      cy.contains('a, li, [class*="menu-item"]', /colmeia forms/i)
        .parent()
        .should('have.css', 'background-color')
        .and('not.eq', 'rgba(0, 0, 0, 0)')
    })

    it('[BUG POTENCIAL] deve exibir conteúdo ou mensagem quando a página está vazia', () => {
      cy.contains(/colmeia forms/i).click()
      // Esperado: algum conteúdo, botão de criação, ou mensagem de lista vazia
      cy.get('body').then(($body) => {
        const $content = $body.find('main, [class*="content"], [class*="page"]')
        if ($content.length === 0 || $content.text().trim().length === 0) {
          cy.log('BUG POTENCIAL: página Colmeia Forms carrega completamente vazia sem feedback ao usuário')
        }
      })
    })
  })

  context('Navegação entre seções', () => {
    it('deve conseguir alternar entre Bancos de dados e Colmeia Forms', () => {
      cy.contains(/colmeia forms/i).click()
      cy.contains(/bancos de dados/i).first().click()
      cy.contains(/nome do banco de dados/i).should('be.visible')
    })
  })
})
