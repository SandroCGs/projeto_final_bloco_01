import { Produto } from "../model/Produto";

export interface ProdutoRepository{

    // CRUD da Conta
    adicionaProduto(produto: Produto): void;
    listarProdutos(): void;
    buscarProdutoId(id: number): void;
    atualizarProduto(produto: Produto): void;
    deletarProduto(id: number): void;

    //Métodos da Classe
    //exibirDados(): void; 
}