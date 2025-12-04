import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import { createServer } from 'http';

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// Caminho correto das views e public
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
// COLOCAR OS MODELS AQUI (colocar o caminho ../)
import Salgado from "../models/salgado.js";
import Combo from "../models/combo.js";
import Bebida from "../models/bebida.js";
import Sobremesa from "../models/sobremesa.js";


//FIM MODELS

// Servir arquivos estáticos
//app.use(express.static(join(__dirname, '../public')));
app.set('views', join(__dirname, '../views'));

// Rotas
import multer from 'multer';

const storage = multer.memoryStorage();
const upload = multer({ storage });

// COLOCAR AS ROTAS AQUI

// HOME
app.get("/", (req, res) => {
  res.render("index");
});


// =================== SALGADO ========================

app.get("/salgado/lst", async (req, res) => {
  const q = req.query.q;
  let filtro = {};

  if (q) {
    filtro = {
      $or: [
        { tipo: { $regex: q, $options: "i" } },
        { nome: { $regex: q, $options: "i" } },
        { descricao: { $regex: q, $options: "i" } }
      ]
    };
  }

  const salgados = await Salgado.find(filtro);
  res.render("salgado/lst", { salgados, q });
});

app.get("/salgado/add", (req, res) => {
  res.render("salgado/add");
});

app.post("/salgado/add/ok", upload.single("foto"), async (req, res) => {
  await Salgado.create({
    tipo: req.body.tipo,
    nome: req.body.nome,
    descricao: req.body.descricao,
    preco: req.body.preco,
    foto: req.file ? req.file.buffer : null
  });

  res.render("salgado/addok", {
    tipo: req.body.tipo,
    nome: req.body.nome,
    descricao: req.body.descricao,
    preco: req.body.preco
  });
});

app.get("/salgado/del/:id", async (req, res) => {
  await Salgado.findByIdAndDelete(req.params.id);
  res.redirect("/salgado/lst");
});

app.get("/salgado/edt/:id", async (req, res) => {
  const salgado = await Salgado.findById(req.params.id);
  res.render("salgado/edt", { salgado });
});

app.post("/salgado/edt/:id", upload.single("foto"), async (req, res) => {
  let dados = req.body;

  if (req.file) {
    dados.foto = req.file.buffer;
  }

  await Salgado.findByIdAndUpdate(req.params.id, dados);
  res.render("salgado/edtok");
});


// =================== COMBO ==========================

app.get("/combo/lst", async (req, res) => {
  const q = req.query.q;
  let filtro = {};

  if (q) {
    filtro = {
      $or: [
        { cliente: { $regex: q, $options: "i" } },
        { incluso: { $regex: q, $options: "i" } }
      ]
    };
  }

  const combos = await Combo.find(filtro);
  res.render("combo/lst", { combos, q });
});

app.get("/combo/add", (req, res) => {
  res.render("combo/add");
});

app.post("/combo/add/ok", async (req, res) => {
  await Combo.create(req.body);
  res.render("combo/addok");
});

app.get("/combo/del/:id", async (req, res) => {
  await Combo.findByIdAndDelete(req.params.id);
  res.redirect("/combo/lst");
});

app.get("/combo/edt/:id", async (req, res) => {
  const combo = await Combo.findById(req.params.id);
  res.render("combo/edt", { combo });
});

app.post("/combo/edt/:id", async (req, res) => {
  await Combo.findByIdAndUpdate(req.params.id, req.body);
  res.render("combo/edtok");
});


// =================== BEBIDA ==========================

app.get("/bebida/lst", async (req, res) => {
  const q = req.query.q;
  let filtro = {};

  if (q) {
    filtro = {
      $or: [
        { tipo: { $regex: q, $options: "i" } },
        { nome: { $regex: q, $options: "i" } }
      ]
    };
  }

  const bebidas = await Bebida.find(filtro);
  res.render("bebida/lst", { bebidas, q });
});

app.get("/bebida/add", (req, res) => {
  res.render("bebida/add");
});

app.post("/bebida/add/ok", upload.single("foto"), async (req, res) => {
  await Bebida.create({
    tipo: req.body.tipo,
    nome: req.body.nome,
    volumeML: req.body.volumeML,   // CORRIGIDO
    preco: req.body.preco,
    foto: req.file ? req.file.buffer : null
  });

  res.render("bebida/addok", {
    tipo: req.body.tipo,
    nome: req.body.nome,
    volumeML: req.body.volumeML,
    preco: req.body.preco
  });
});

app.get("/bebida/del/:id", async (req, res) => {
  await Bebida.findByIdAndDelete(req.params.id);
  res.redirect("/bebida/lst");
});

app.get("/bebida/edt/:id", async (req, res) => {
  const bebida = await Bebida.findById(req.params.id);
  res.render("bebida/edt", { bebida });
});

app.post("/bebida/edt/:id", upload.single("foto"), async (req, res) => {
  let dados = {
    tipo: req.body.tipo,
    nome: req.body.nome,
    volumeML: req.body.volumeML,
    preco: req.body.preco
  };

  if (req.file) {
    dados.foto = req.file.buffer;
  }

  await Bebida.findByIdAndUpdate(req.params.id, dados);
  res.render("bebida/edtok");
});


// =================== SOBREMESA ==========================

app.get("/sobremesa/lst", async (req, res) => {
  const q = req.query.q;
  let filtro = {};

  if (q) {
    filtro = {
      $or: [
        { pedido: { $regex: q, $options: "i" } },
        { sabor: { $regex: q, $options: "i" } },
        { pagamento: { $regex: q, $options: "i" } }
      ]
    };
  }

  const sobremesas = await Sobremesa.find(filtro);
  res.render("sobremesa/lst", { sobremesas, q });
});

app.get("/sobremesa/add", (req, res) => {
  res.render("sobremesa/add");
});

app.post("/sobremesa/add/ok", async (req, res) => {
  await Sobremesa.create(req.body);
  res.render("sobremesa/addok");
});

app.get("/sobremesa/del/:id", async (req, res) => {
  await Sobremesa.findByIdAndDelete(req.params.id);
  res.redirect("/sobremesa/lst");
});

app.get("/sobremesa/edt/:id", async (req, res) => {
  const sobremesa = await Sobremesa.findById(req.params.id);
  res.render("sobremesa/edt", { sobremesa });
});

app.post("/sobremesa/edt/:id", async (req, res) => {
  await Sobremesa.findByIdAndUpdate(req.params.id, req.body);
  res.render("sobremesa/edtok");
});


// =================== SITE ==========================

app.get("/site", async (req, res) => {
  const salgados = await Salgado.find();
  const bebidas = await Bebida.find();
  const combos = await Combo.find();
  const sobremesas = await Sobremesa.find();


  res.render("site/index", {
    salgados,
    bebidas,
    combos,
    sobremesas
  });
});


//FIM ROTAS
app.listen(3001)
// Exporta o handler compatível com Vercel
export default app;