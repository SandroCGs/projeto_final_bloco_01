import readlinesync = require("readline-sync");

export function main() {

    let opcao: number;
    
    
    console.clear();
    do {

        console.log("*****************************************************");
        console.log("                                                     ");       console.log("                                                     ");
        console.log("                   VENDE DE TUDO                     ");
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
        
        switch (opcao){
            case 1:
                console.log("\n- Adicionar Produto -\n");
                //Adicionar Produto
                
                keyPressClear();
                break;

            case 2:
             console.log("\n- Listar Produtos -\n");
            //Listar Produtos
                
                keyPressClear();
                break;

            case 3:
                console.log("\n- Buscar Produto por ID -\n");

                keyPressClear()
                break;

            case 4:
                console.log("\n- Atualizar Produto -\n");
                
                keyPressClear()
                break;

            case 5:
                //Excluir Produto
                console.log("\n- Excluir Produto -\n");
                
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

    } while(true)

    function keyPressClear(): void{
        console.log("Aperte enter para continuar...");
        readlinesync.prompt();
        console.clear();
    }
}
main();