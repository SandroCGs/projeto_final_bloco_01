import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository{

    private listaProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0;
    
    adicionaProduto(produto: Produto): void {
        try {
            this.listaProdutos.push(produto);
            console.log("\n Produto criado com sucesso!\n");    
        } catch (error) {
            console.log("Não foi possível incluir produto");
        }
        
    }
    
    listarProdutos(): void {
        for (let produto of this.listaProdutos){
            produto.exibirDados();
            console.log("---------------------------");
        }
    }
    
    buscarProdutoId(id: number): void {
        let buscaProduto = this.buscarNoArray(id);

        if (buscaProduto != null){
            buscaProduto.exibirDados();
        } else {
            console.log(`Não há produto cadastrado no ID ${id}.`);
        }
    }
    
    atualizarProduto(produto: Produto): void {
        let buscaProduto = this.buscarNoArray(produto.id);

        if (buscaProduto != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscaProduto)] = produto;
            console.log("\nProduto Atualizado com sucesso!\n");
        } else
            console.log(`Não foi possível encontrar produto com ID ${produto.id}`);
    }
    
    deletarProduto(id: number): void {
        let buscaProduto = this.buscarNoArray(id);

        if (buscaProduto != null){
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaProduto), 1);
            console.log("O Produto foi não faz mais parte do catálogo!");
        } else
            console.log(`Não foi possível encontrar produto com ID ${id}.`);
    }


    //* Gerar número da Conta
    public gerarID(): number {
        return ++ this.id;
    }

    //* Checa se uma Conta existe
    public buscarNoArray(id: number): Produto | null {
        for (let produto of this.listaProdutos){
            if (produto.id === id)
                return produto;
        }
        return null;
    }

}
    