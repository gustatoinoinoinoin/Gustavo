import conexao from "../config/conexao.js";

const BebidaSchema = new conexao.Schema({
    tipo: String,
    nome: String,
    volumeML: Number,
    preco: Number,

    foto: {
        type: Buffer,
        get(valor) {
            if (!valor) return null;
            return `data:image/png;base64,${valor.toString('base64')}`;
        }
    },

    fotoTipo: String
},
{
    toJSON: { getters: true },
    toObject: { getters: true }
});

const Bebida = conexao.model("Bebida", BebidaSchema);
export default Bebida;
