export abstract class Produto {

    private _id: number;
    private _nome: string;
    private _preco: number;
    private _descricao: string;
    private _categoria: string;

    constructor (id: number, nome: string, preco: number, descricao: string, categoria: string){
        this._id = id;
        this._nome = nome;
        this._preco = preco;
        this._descricao = descricao;
        this._categoria = categoria;
    }
    
    //*getter/setters
    public get id(): number {
        return this._id;}
    public set id(id: number) {
        this._id = id;}

    public get nome(): string {
        return this._nome;}
    public set nome(nome: string) {
        this._nome = nome;}

    public get preco(): number {
        return this._preco;}
    public set preco(preco: number) {
        this._preco = preco;}

    public get descricao(): string {
        return this._descricao;}
    public set descricao(descricao: string) {
        this._descricao = descricao;}

    public get categoria(): string {
        return this._categoria;}
    public set categoria(categoria: string) {
        this._categoria = categoria;}

    public exibirDados(): void {

        console.log("\n\n*****************************************************");
        console.log("Dados do Produto:");
        console.log("*****************************************************");
        console.log("Id do Produto: " + this._id);
        console.log("Nome: " + this._nome);
        console.log("Preço: " + this._preco.toFixed(2));
        console.log("Descrição: " + this._descricao);

    }

}