function filtrarItens() {
    let input = document.getElementById('barraPesquisa').value.toLowerCase();
    let lista = document.getElementById('listaItens');
    let itens = lista.getElementsByClassName('item');

    // Percorre todos os itens da lista
    for (let i = 0; i < itens.length; i++) {
        let texto = itens[i].textContent || itens[i].innerText;
        
        // Verifica se o texto do item inclui o que foi digitado
        if (texto.toLowerCase().includes(input)) {
            itens[i].style.display = ""; // Mostra
        } else {
            itens[i].style.display = "none"; // Oculta
        }
    }
}
