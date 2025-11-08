describe('Testes automatizados na rota de login do site SauceDemo', () => {

    it('Login com dados corretos deve redirecionar para a página de produtos', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.url().should('include', '/inventory.html')
    })


    it('Login com senha incorreta deve exibir mensagem de erro ao usuário', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('wrong_password')
        cy.get('#login-button').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Username and password do not match any user in this service')
    })


    it('Login com usuário bloqueado deve mostrar aviso de conta bloqueada', () => {

        cy.get('#user-name').type('locked_out_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Sorry, this user has been locked out.')
    })


    it('Tentativa de login com campos vazios deve impedir acesso e exibir alerta', () => {

        cy.get('#login-button').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Epic sadface: Username is required')
    })

})
