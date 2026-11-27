// traducao de palavaras chaves
const traducoes = {
  Alive: "Vivo",
  Dead: "Morto",
  unknown: "Desconhecido",
  Male: "Masculino",
  Female: "Feminino",
  Genderless: "Sem gênero",
  Human: "Humano",
  Alien: "Alienígena",
  Humanoid: "Humanoide",
  Robot: "Robô",
  Animal: "Animal",
  Disease: "Doença",
  "Mythological Creature": "Criatura mitológica",
};

function traduzir(palavra) {
  // se nao tiver vem a que ja estava
  return traducoes[palavra] || palavra;
}
