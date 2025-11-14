import { Produto } from "./Produto";

export class BoardGame extends Produto{

    private _numeroDeJogadores: number;
    private _duracao: number;
    

    //id, nome, preco, descricao, categoria
    constructor(id: number, nome: string, preco: number, descricao: string, categoria: string, numeroDeJogadores: number, duracao: number){
        super(id, nome, preco, descricao, categoria)
        this._numeroDeJogadores = numeroDeJogadores;
        this._duracao = duracao;
    }

    public get numeroDeJogadores(): number {
        return this._numeroDeJogadores;}
    public set numeroDeJogadores(njogadores: number) {
        this._numeroDeJogadores = njogadores;}
    public get duracao(): number {
        return this._duracao;}
    public set duracao(duracao: number) {
        this._duracao = duracao;}

    public exibirDados(): void {
        super.exibirDados();
        console.log("Número de Jogadores: " + this._numeroDeJogadores);
        console.log("Duração: " + this._duracao + " min.");
    }
    
}