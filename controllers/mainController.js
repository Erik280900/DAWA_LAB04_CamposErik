const messages = [];
const pokedex = [];

const home =  (req, res) => {
    res.render("home", { title: "Inicio" });
  };

const about = (req, res) => {
    res.render("about", { title: "Acerca de" });
  };

const contact = (req, res) => {
  res.render("contact");
};

const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;
  console.log("Mensaje recibido:", { nombre, email, mensaje }); // Mostrar en consola
  messages.push({ nombre, email, mensaje });
  res.redirect("/admin");
};

const admin = (req, res) => {
  res.render("admin", { messages });
};

const pokedexForm = (req, res) => {
  res.render("pokedex", { pokedex });
};

const savePokemon = (req, res) => {
  console.log("req.body:", req.body);
  const { nombre, tipo, habilidad, region, evolucion } = req.body;
  pokedex.push({ nombre, tipo, habilidad, region, evolucion });
  res.render("pokedex", { pokedex });
};

const mainController = {
  home,
  about,
  contact,
  saveContact,
  admin,
  pokedexForm,
  savePokemon
};

module.exports = mainController;
