import { Produto } from "./Produto";

export class Eletronico extends Produto{
    private _voltagem: number;

    //id, nome, preco, descricao, categoria:
    constructor(id: number, nome: string, preco: number, descricao: string, categoria: string, voltagem: number){
        super(id, nome, preco, descricao, categoria)
        this._voltagem = voltagem;
    }

    public get voltagem(): number {
        return this._voltagem;}
    public set voltagem(voltagem: number) {
        this._voltagem = voltagem;}

    public exibirDados(): void {
        super.exibirDados();
        console.log("Voltagem: " + this._voltagem);
    }

    //não vendemos produtos bivolt ainda
    public validaTensao(tensao: number): boolean{
        return tensao === 127 || tensao === 220 ;     
    }
}