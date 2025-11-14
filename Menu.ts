import readlinesync = require("readline-sync");
import { ProdutoController } from "./src/controller/ProdutoController";
import { Eletronico } from "./src/model/Eletronico";
import { BoardGame } from "./src/model/BoardGame";


export function main() {

    //instância do controller
    let produtos: ProdutoController = new ProdutoController();

    //id(), nome, preco, descricao, categoria
    let opcao, preco, numeroDeJogadores, duracao, voltagem, numCategoria, id: number;
    let nome, descricao, categoria: string;

    const tiposCategoria = ['eletronico', 'boardgame'];

    console.clear();
    do {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                  CASA DOS JOGOS                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Adicionar Produto                    ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Buscar Produto por ID                ");
        console.log("            4 - Atualizar Produto                    ");
        console.log("            5 - Excluir Produto                      ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        //console.clear();
        switch (opcao) {

            case 1:
                console.log("\n- Adicionar Produto -\n");
                //-id(), nome, preco, descricao, categoria
                console.log("\nDigite o Nome do Produto: ");
                nome = readlinesync.question("");

                console.log("\nDigite o Preço do Produto: ");
                preco = readlinesync.questionFloat("");

                console.log("\nDigite a Descrição do Produto: ");
                descricao = readlinesync.question("");

                do {
                    console.log("\n## Categorias: ##");
                    console.log("1 - BoardGame\n2 - Eletrônico");
                    console.log("Digite uma opção para Categoria:")
                    numCategoria = readlinesync.questionInt("");
                    if (numCategoria < 1 || numCategoria > 2) {
                        console.log("\nDigite uma opção válida!\n")
                    }
                } while (numCategoria < 1 || numCategoria > 2);

                if (numCategoria == 1) {
                    categoria = "BoardGame";
                    //numeroDeJogadores, duracao
                    console.log("\nDigite o número de jogadores:");
                    numeroDeJogadores = readlinesync.questionInt("");
                    console.log("\nDigite a duração (min):");
                    duracao = readlinesync.questionInt("");

                    produtos.adicionaProduto(new BoardGame(produtos.gerarID(), nome, preco, descricao, categoria, numeroDeJogadores, duracao));

                } else {
                    categoria = "Eletrônico";
                    //voltagem
                    console.log("\nDigite a voltagem:");
                    voltagem = readlinesync.questionInt("");

                    while (!(voltagem === 127 || voltagem === 220)) {
                        console.log("Valores válidos: 127 ou 220.");
                        voltagem = readlinesync.questionInt("");
                    }

                    produtos.adicionaProduto(new Eletronico(produtos.gerarID(), nome, preco, descricao, categoria, voltagem));
                }


                keyPressClear();
                break;

            case 2:
                console.log("\n- Listar Produtos -\n");
                //Listar Produtos
                produtos.listarProdutos();

                keyPressClear();
                break;

            case 3:
                console.log("\n- Buscar Produto por ID -\n");
                console.log("Digite o ID do produto: ");
                id = readlinesync.questionInt("")
                produtos.buscarProdutoId(id);

                keyPressClear()
                break;

            case 4:
                console.log("\n- Atualizar Produto -\n");
                console.log("Digite o ID do produto:");
                id = readlinesync.questionInt("");

                let produto = produtos.buscarNoArray(id);

                if (produto != null) {
                    console.log("\n- Adicionar Produto -\n");
                    //-id(), nome, preco, descricao, categoria
                    console.log("\nDigite o Nome do Produto: ");
                    nome = readlinesync.question("");

                    console.log("\nDigite o Preço do Produto: ");
                    preco = readlinesync.questionFloat("");

                    console.log("\nDigite a Descrição do Produto: ");
                    descricao = readlinesync.question("");

                    do {
                        console.log("\n## Categorias: ##");
                        console.log("1 - BoardGame\n2 - Eletrônico");
                        console.log("Digite uma opção para Categoria:")
                        numCategoria = readlinesync.questionInt("");
                        if (numCategoria < 1 || numCategoria > 2) {
                            console.log("\nDigite uma opção válida!\n")
                        }
                    } while (numCategoria < 1 || numCategoria > 2);

                    if (numCategoria == 1) {
                        categoria = "BoardGame";
                        //numeroDeJogadores, duracao
                        console.log("\nDigite o número de jogadores:");
                        numeroDeJogadores = readlinesync.questionInt("");
                        console.log("\nDigite a duração (min):");
                        duracao = readlinesync.questionInt("");

                        produtos.atualizarProduto(new BoardGame(id, nome, preco, descricao, categoria, numeroDeJogadores, duracao));

                    } else {
                        categoria = "Eletrônico";
                        //voltagem
                        console.log("\nDigite a voltagem:");
                        voltagem = readlinesync.questionInt("");

                        while (!(voltagem === 127 || voltagem === 220)) {
                            console.log("Valores válidos: 127 ou 220.");
                            voltagem = readlinesync.questionInt("");
                        }

                        produtos.atualizarProduto(new Eletronico(id, nome, preco, descricao, categoria, voltagem));
                    } 

                } else 
                    console.log(`\nNão foi possível encontrar produto com ID ${id}\n`)

                keyPressClear()
                break;

            case 5:
                //Excluir Produto
                console.log("\n- Excluir Produto -\n");

                console.log("Digite o ID do Produto:");
                id = readlinesync.questionInt("");

                produtos.deletarProduto(id);

                keyPressClear()
                break;

            case 0:
                console.clear();
                console.log("\n- Aplicação Encerrada -\n");
                process.exit(0);
                break;

            default:

                console.log("\nDigite uma opção válida!\n");
                keyPressClear();
                break;
        }

    } while (true)

    function keyPressClear(): void {
        console.log("Aperte enter para continuar...");
        readlinesync.prompt();
        console.clear();
    }
}
main();