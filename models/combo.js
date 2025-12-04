import conexao from "../config/conexao.js";

const ComboSchema = conexao.Schema({
    cliente:{type:String},
    quantidade:{type:Number},
    incluso:{type:String},
    preco:{type:Number}

})
const Combo = conexao.model("Combo", ComboSchema);
export default Combo