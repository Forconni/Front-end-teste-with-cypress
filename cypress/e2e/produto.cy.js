describe('Testes automatizados na página de produtos do site SauceDemo', () => {

    it('Exibir todos os produtos corretamente após o login', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('.inventory_item')
            .should('have.length', 6)
    })


    it('Ordenação A → Z deve listar os produtos em ordem alfabética crescente', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('.product_sort_container').select('Name (A to Z)')

        cy.get('.inventory_item_name').then(items => {
            const names = [...items].map(item => item.innerText)
            const sortedNames = [...names].sort()

            expect(names).to.deep.equal(sortedNames)
        })
    })


    it('Ordenação Z → A deve listar os produtos em ordem alfabética decrescente', () => {

        cy.get('#user-name').type('standard_user')
        cy.get('#password').type('secret_sauce')
        cy.get('#login-button').click()

        cy.get('.product_sort_container').select('Name (Z to A)')

        cy.get('.inventory_item_name').then(items => {
            const names = [...items].map(item => item.innerText)
            const sortedNames = [...names].sort().reverse()

            expect(names).to.deep.equal(sortedNames)
        })
    })

})
