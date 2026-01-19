describe('Página de cadastro', () => {
  it('Deve preencher corretamente os campos do formulário para cadastrar um novo usuário', () => {
    cy.visit('https://adopet-frontend-cypress.vercel.app/');
    cy.get('[data-test="register-button"]').click();
    cy.get('[data-test="input-name"]').type('nomequalquer da silva')
    cy.get('[data-test="input-email"]').type('qualquer@email.com')
    cy.get('[data-test="input-password"]').type('qualquerSenha1')
    cy.get('[data-test="input-confirm-password"]').type('qualquerSenha1')
    cy.get('[data-test="submit-button"]').click()        
  })
})