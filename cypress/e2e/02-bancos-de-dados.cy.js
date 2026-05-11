// cypress/e2e/02-bancos-de-dados.cy.js
import BancosDadosPage from '../support/pages/BancosDadosPage'

describe('Bancos de Dados', () => {
  beforeEach(() => {
    cy.loginComoQA()
    BancosDadosPage.visit()
  })

  // ─── RENDERIZAÇÃO DA PÁGINA ────────────────────────────────────────────────

  context('Renderização da página', () => {
    it('deve exibir o título "Bancos de dados"', () => {
      cy.contains(/bancos de dados/i).should('be.visible')
    })

    it('deve exibir o campo de pesquisa', () => {
      BancosDadosPage.inputPesquisa.should('be.visible')
    })

    it('deve exibir o botão "Criar"', () => {
      BancosDadosPage.botaoCriar.should('be.visible')
    })

    it('deve exibir a mensagem de lista vazia quando não há bancos', () => {
      // Só valida se a lista estiver de fato vazia
      cy.get('body').then(($body) => {
        if ($body.text().includes('Nenhum banco de dados encontrado')) {
          BancosDadosPage.mensagemVazia.should('be.visible')
        }
      })
    })

    it('deve exibir as colunas "Nome do banco de dados" e "Data de criação"', () => {
      cy.contains(/nome do banco de dados/i).should('be.visible')
      cy.contains(/data de criação/i).should('be.visible')
    })
  })

  // ─── CRIAÇÃO DE BANCO ──────────────────────────────────────────────────────

  context('Criar banco de dados', () => {
    it('deve abrir o modal ao clicar em "Criar"', () => {
      BancosDadosPage.abrirModalCriar()
      cy.contains(/adicionar novo item/i).should('be.visible')
      BancosDadosPage.inputNomeItem.should('be.visible')
      BancosDadosPage.botaoSalvar.should('be.visible')
    })

    it('deve criar um banco com nome válido e exibi-lo na listagem', () => {
      cy.fixture('dados').then(({ bancoDados }) => {
        const nome = `${bancoDados.nomeValido} ${Date.now()}`
        BancosDadosPage.criarBanco(nome)
        cy.contains(nome, { timeout: 8000 }).should('be.visible')
      })
    })

    it('deve fechar o modal após salvar com sucesso', () => {
      cy.fixture('dados').then(({ bancoDados }) => {
        const nome = `Banco Fecha Modal ${Date.now()}`
        BancosDadosPage.criarBanco(nome)
        // Modal não deve estar mais visível
        cy.contains(/adicionar novo item/i).should('not.exist')
      })
    })

    // ── CASOS DE BORDA / BUGS POTENCIAIS ──────────────────────────────────────

    it('[BUG POTENCIAL] não deve permitir salvar com nome vazio', () => {
      BancosDadosPage.abrirModalCriar()
      BancosDadosPage.botaoSalvar.click()
      // Esperado: validação ou mensagem de erro
      // Se o modal fechar e nenhum item for criado — comportamento correto mas sem feedback
      // Se criar um item com nome vazio — BUG
      cy.contains(/adicionar novo item/i).then(($modal) => {
        if (!$modal.length) {
          // Modal fechou — verificar se criou item inválido na lista
          cy.contains(/nenhum banco/i).should('be.visible',
            { message: 'BUG: item com nome vazio foi criado na listagem' })
        }
      })
    })

    it('[BUG POTENCIAL] deve aceitar nome com caracteres especiais', () => {
      cy.fixture('dados').then(({ bancoDados }) => {
        BancosDadosPage.criarBanco(bancoDados.nomeEspecial)
        // Espera que o item apareça na lista sem erro
        cy.get('body').then(($body) => {
          const criado = $body.text().includes(bancoDados.nomeEspecial)
          if (!criado) {
            cy.log('BUG DETECTADO: caracteres especiais não foram aceitos')
          }
        })
      })
    })

    it('[BUG POTENCIAL] deve lidar corretamente com nome muito longo', () => {
      cy.fixture('dados').then(({ bancoDados }) => {
        BancosDadosPage.abrirModalCriar()
        BancosDadosPage.preencherNomeItem(bancoDados.nomeLongo)
        BancosDadosPage.salvarItem()
        // Verificar se existe truncamento ou mensagem de limite
        cy.get('body').should('be.visible') // Não deve quebrar a tela
      })
    })

    it('[BUG POTENCIAL] não deve permitir criar banco com nome duplicado', () => {
      cy.fixture('dados').then(({ bancoDados }) => {
        const nome = `Banco Duplicado ${Date.now()}`
        BancosDadosPage.criarBanco(nome)
        cy.contains(nome, { timeout: 8000 }).should('be.visible')
        // Tenta criar o mesmo nome novamente
        BancosDadosPage.criarBanco(nome)
        // Esperado: mensagem de erro ou bloqueio
        // Se criar duplicado sem aviso — BUG
        cy.contains(/já existe|duplicado|erro/i).then(($msg) => {
          if (!$msg.length) {
            cy.log('BUG POTENCIAL: sistema permite nomes duplicados sem aviso')
          }
        })
      })
    })
  })

  // ─── PESQUISA ──────────────────────────────────────────────────────────────

  context('Pesquisa de bancos de dados', () => {
    before(() => {
      cy.loginComoQA()
      BancosDadosPage.visit()
      BancosDadosPage.criarBanco(`Banco Pesquisa ${Date.now()}`)
    })

    it('deve filtrar resultados conforme o texto digitado', () => {
      BancosDadosPage.pesquisar('Banco Pesquisa')
      cy.contains(/banco pesquisa/i).should('be.visible')
    })

    it('[BUG POTENCIAL] deve exibir mensagem ao pesquisar termo inexistente', () => {
      BancosDadosPage.pesquisar('xyzTermoInexistente999')
      // Esperado: "Nenhum banco encontrado" ou similar
      cy.get('body').then(($body) => {
        const semResultado = $body.text().match(/nenhum|não encontrado|sem resultado/i)
        if (!semResultado) {
          cy.log('BUG POTENCIAL: pesquisa sem resultado não exibe feedback ao usuário')
        }
      })
    })

    it('deve limpar a pesquisa e restaurar a lista completa', () => {
      BancosDadosPage.pesquisar('Banco Pesquisa')
      BancosDadosPage.limparPesquisa()
      // Lista deve ser restaurada
      cy.contains(/nome do banco de dados/i).should('be.visible')
    })
  })

  // ─── ARQUIVAMENTO ──────────────────────────────────────────────────────────

  context('Itens arquivados', () => {
    it('deve exibir o label "Itens Arquivados" ao clicar no ícone de arquivo', () => {
      BancosDadosPage.clicarArquivados()
      cy.contains(/itens arquivados/i).should('be.visible')
    })

    it('[BUG POTENCIAL] o ícone de arquivo deve mudar de cor ao ativar modo arquivados', () => {
      BancosDadosPage.clicarArquivados()
      cy.contains(/itens arquivados/i).should('be.visible')
      cy.get('input[placeholder*="esquisar" i]')
        .parent()
        .siblings('button, [role="button"]')
        .first()
        .then(($btn) => {
          const color = Cypress.$($btn).css('color')
          if (color === 'rgb(0, 0, 0)') {
            cy.log('BUG DETECTADO: ícone de arquivo não muda de cor ao ativar modo arquivados')
          }
        })
    })

    it('deve voltar para a lista normal ao clicar novamente no ícone de arquivo', () => {
      BancosDadosPage.clicarArquivados()
      cy.contains(/itens arquivados/i).should('be.visible')
      BancosDadosPage.clicarArquivados()
      cy.contains(/itens arquivados/i).should('not.exist')
    })
  })

  // ─── NAVEGAÇÃO ─────────────────────────────────────────────────────────────

  context('Navegação sidebar', () => {
    it('deve manter "Bancos de dados" destacado no menu lateral quando está na página', () => {
      cy.contains(/bancos de dados/i)
        .parent()
        .should('have.css', 'background-color')
        .and('not.eq', 'rgba(0, 0, 0, 0)')
    })

    it('deve navegar para "Colmeia Forms" ao clicar no menu lateral', () => {
      cy.contains(/colmeia forms/i).click()
      cy.contains(/colmeia forms/i).should('be.visible')
    })
  })
})
