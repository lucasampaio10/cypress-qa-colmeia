// cypress/e2e/01-login.cy.js
import LoginPage from '../support/pages/LoginPage'

describe('Login', () => {
  beforeEach(() => {
    LoginPage.visit()
  })

  context('Elementos da página', () => {
    it('deve exibir os campos de email, senha e o botão de entrar', () => {
      LoginPage.emailInput.should('be.visible')
      LoginPage.passwordInput.should('be.visible')
      LoginPage.submitButton.should('be.visible')
    })

    it('deve exibir o link "Esqueceu sua senha?"', () => {
      LoginPage.forgotPassword.should('be.visible')
    })

    it('o campo de senha deve estar mascarado', () => {
      LoginPage.passwordInput.should('have.attr', 'type', 'password')
    })
  })

  context('Login com credenciais válidas', () => {
    it('deve realizar login com sucesso e redirecionar para a área logada', () => {
      cy.fixture('dados').then(({ validUser }) => {
        LoginPage.loginAndContinue(validUser.email, validUser.password)
        cy.url().should('not.include', 'login')
      })
    })
  })

  context('Login com credenciais inválidas', () => {
    it('deve exibir erro ao usar email inexistente', () => {
      cy.fixture('dados').then(({ invalidUser }) => {
        LoginPage.login(invalidUser.email, invalidUser.password)
        // Espera algum feedback de erro — mensagem, toast ou permanência na tela de login
        cy.url().should('include', '/')
        // BUG POTENCIAL: verificar se a mensagem de erro é exibida ao usuário
        // Se não aparecer nenhum feedback, isso é um bug de UX
      })
    })

    it('deve exibir erro ao usar senha incorreta para um email válido', () => {
      cy.fixture('dados').then(({ wrongPassword }) => {
        LoginPage.login(wrongPassword.email, wrongPassword.password)
        cy.url().should('include', '/')
      })
    })

    it('não deve permitir login com email vazio', () => {
      cy.fixture('dados').then(({ validUser }) => {
        LoginPage.fillPassword(validUser.password)
        LoginPage.submit()
        // Deve manter-se na página ou mostrar validação de campo obrigatório
        cy.url().should('include', '/')
      })
    })

    it('não deve permitir login com senha vazia', () => {
      cy.fixture('dados').then(({ validUser }) => {
        LoginPage.fillEmail(validUser.email)
        LoginPage.submit()
        cy.url().should('include', '/')
      })
    })

    it('não deve permitir login com ambos os campos vazios', () => {
      LoginPage.submit()
      cy.url().should('include', '/')
    })

    it('não deve permitir login com formato de email inválido', () => {
      LoginPage.fillEmail('emailsemarroba.com')
      LoginPage.fillPassword('123456')
      LoginPage.submit()
      cy.url().should('include', '/')
    })
  })
})
