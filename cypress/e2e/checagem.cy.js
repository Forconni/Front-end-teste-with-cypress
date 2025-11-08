describe('Testes automatizados na rota de checkout do site SauceDemo', () => {

    it('Inserir informações válidas e prosseguir para a página de revisão', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()

        cy.get('[data-test="checkout"]').click()
        cy.get('#first-name').type('Igor')
        cy.get('#last-name').type('Silva')
        cy.get('#postal-code').type('12345')
        cy.get('[data-test="continue"]').click()

        cy.url().should('include', '/checkout-step-two.html')
    })


    it('Deixar campos em branco deve exibir mensagem de erro obrigatória', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()

        cy.get('[data-test="checkout"]').click()
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="error"]')
            .should('be.visible')
            .and('contain', 'Error: First Name is required')
    })


    it('Concluir a compra deve exibir a mensagem de agradecimento ao usuário', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()

        cy.get('[data-test="checkout"]').click()
        cy.get('#first-name').type('Igor')
        cy.get('#last-name').type('Silva')
        cy.get('#postal-code').type('12345')
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="finish"]').click()

        cy.get('.complete-header')
            .should('be.visible')
            .and('contain', 'Thank you for your order!')
    })


    it('Cancelar o checkout deve retornar para a página principal de produtos', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('.shopping_cart_link').click()

        cy.get('[data-test="checkout"]').click()
        cy.get('#first-name').type('Igor')
        cy.get('#last-name').type('Silva')
        cy.get('#postal-code').type('12345')
        cy.get('[data-test="continue"]').click()

        cy.get('[data-test="cancel"]').click()

        cy.url().should('include', '/inventory.html')
    })

})
