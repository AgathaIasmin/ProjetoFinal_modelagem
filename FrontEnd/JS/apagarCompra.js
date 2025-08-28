document.addEventListener('DOMContentLoaded', () => {
    const buscarIdInput = document.getElementById('buscarIdCompra') 
    const btnBuscarCompra = document.getElementById('btnBuscarCompra') 
    const dadosCompraDiv = document.getElementById('dadosCompra') 
    const mensagemDiv = document.getElementById('mensagem') 
    const btnApagarCompra = document.getElementById('btnApagarCompra') 

    btnBuscarCompra.addEventListener('click', async () => {
        dadosCompraDiv.innerHTML = '' 
        mensagemDiv.textContent = '' 
        btnApagarCompra.style.display = 'none' 

        const id = buscarIdInput.value 

        if (!id) {
            mensagemDiv.textContent = 'Por favor, digite um ID para buscar a compra.' 
            return 
        }

        try {
            const response = await fetch(`http://localhost:3000/compra/${id}`) 
            
            if (!response.ok) {
                throw new Error('Compra não encontrada.') 
            }
            
            const compra = await response.json() 
            
            dadosCompraDiv.innerHTML = `
                <p><strong>ID da Compra:</strong> ${compra.idCompra}</p>
                <p><strong>ID do Usuário:</strong> ${compra.idUsuario}</p>
                <p><strong>ID do Produto:</strong> ${compra.idProduto}</p>
                <p><strong>Preço Final:</strong> R$ ${compra.precoFinal}</p>
            ` 

            btnApagarCompra.style.display = 'block' 
            btnApagarCompra.dataset.compraId = compra.idCompra 
        } catch (error) {
            mensagemDiv.textContent = `Erro: ${error.message}` 
            mensagemDiv.style.color = 'red' 
        }
    }) 

    btnApagarCompra.addEventListener('click', async () => {
        const compraId = btnApagarCompra.dataset.compraId 
        
        const confirmacao = confirm(`Tem certeza que deseja apagar a compra com ID ${compraId}?`) 

        if (confirmacao) {
            try {
                const response = await fetch(`http://localhost:3000/compra/${compraId}`, {
                    method: 'DELETE'
                }) 

                if (!response.ok) {
                    throw new Error('Erro ao apagar a compra.') 
                }

                dadosCompraDiv.innerHTML = '' 
                btnApagarCompra.style.display = 'none' 
                buscarIdInput.value = '' 
                mensagemDiv.textContent = 'Compra apagada com sucesso!' 
                mensagemDiv.style.color = 'green' 
            } catch (error) {
                mensagemDiv.textContent = `Erro: ${error.message}` 
                mensagemDiv.style.color = 'red' 
            }
        }
    }) 
}) 