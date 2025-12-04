import conexao from "../config/conexao.js";

const SobremesaSchema = conexao.Schema({
    pedido: { type: String },
    sabor: { type: String},
    preco: { type: Number},
    pagamento: { type: String}
});

const Sobremesa = conexao.model("Sobremesa", SobremesaSchema);
export default Sobremesa;
