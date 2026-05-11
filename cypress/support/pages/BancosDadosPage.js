class BancosDadosPage {
  // Seletores
  get titulo()              { return cy.contains('h1, h2, h3', /bancos de dados/i) }
  get inputPesquisa()       { return cy.get('input[placeholder*="Pesquisar" i], input[placeholder*="pesquisa" i]') }
  get botaoCriar()          { return cy.contains('button', /criar/i) }
  get botaoArquivados()     { return cy.get('[class*="archive"], button[class*="archive"], svg').first() }
  get botaoRefresh()        { return cy.get('[data-cy="refresh"], button').filter(':has(svg)').eq(0) }
  get modal()               { return cy.get('[role="dialog"], [class*="modal"], [class*="Modal"]') }
  get inputNomeItem()       { return cy.get('input[placeholder*="Nome do item" i]') }
  get botaoSalvar()         { return cy.contains('button', /salvar/i) }
  get mensagemVazia()       { return cy.contains(/nenhum banco de dados encontrado/i) }
  get labelArquivados()     { return cy.contains(/itens arquivados/i) }
  get listaBancos()         { return cy.get('table tbody tr, [class*="list"] [class*="item"], [class*="row"]') }

  visit() {
    cy.visit('/dashboard/campanha/bancos-de-dados')
  }

  abrirModalCriar() {
    this.botaoCriar.click()
  }

  preencherNomeItem(nome) {
    this.inputNomeItem.clear().type(nome)
  }

  salvarItem() {
    this.botaoSalvar.click()
  }

  criarBanco(nome) {
    this.abrirModalCriar()
    this.preencherNomeItem(nome)
    this.salvarItem()
  }

  pesquisar(termo) {
    this.inputPesquisa.clear().type(termo)
  }

  limparPesquisa() {
    this.inputPesquisa.clear()
  }

  clicarArquivados() {
    cy.get('input[placeholder*="esquisar" i]')
      .parent()
      .siblings('button, [role="button"]')
      .first()
      .click()
  }
}

export default new BancosDadosPage()
