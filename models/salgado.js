import conexao from "../config/conexao.js";

const SalgadoSchema = conexao.Schema({
    tipo:{type:String},
    nome:{type:String, required:true},
    descricao:{type:String},
    preco:{type:Number},
    foto: {type:Buffer,
        get: (valor) => {
            if (!valor) return null;
               return `data:image/png;base64,${valor.toString('base64')}`;
        }
    }
  
})
const Salgado = conexao.model("Salgado", SalgadoSchema);
export default Salgado