// --- 1. CLASSES (LÓGICA DE NEGÓCIO DA AVIAÇÃO) ---

class Voo {
  constructor(codigo, origem, destino) {
    this.codigo = codigo;
    this.origem = origem;
    this.destino = destino;
    this.altitude = 0; 
  }

  decolar() {
    this.altitude = 10000;
    return `Voo ${this.codigo} decolou. Altitude: ${this.altitude} pés.`;
  }

  pousar() {
    this.altitude = 0;
    return `Voo ${this.codigo} pousou no destino (${this.destino}).`;
  }
}

class JatoExecutivo extends Voo {
  constructor(codigo, origem, destino) {
    super(codigo, origem, destino); 
    this.modoSupersonico = false;
  }

  ativarSupersonico() {
    if (this.altitude === 0) {
      return `Aviso: O Jato ${this.codigo} precisa decolar antes de ativar o modo supersônico!`;
    }
    this.modoSupersonico = true;
    this.altitude = 50000; 
    return `⚡ Supersônico ATIVADO! Jato ${this.codigo} subiu para ${this.altitude} pés.`;
  }

  desativarSupersonico() {
    this.modoSupersonico = false;
    this.altitude = 10000; 
    return `Modo Supersônico desativado. Altitude normalizada em ${this.altitude} pés.`;
  }
}

class VooCarga extends Voo {
  constructor(codigo, origem, destino, capacidadeMaxima) {
    super(codigo, origem, destino);
    this.capacidadeMaxima = capacidadeMaxima;
    this.cargaAtual = 0; 
  }

  embarcarCarga(peso) {
    if (this.cargaAtual + peso > this.capacidadeMaxima) {
      return `❌ ERRO: Limite excedido! Faltam apenas ${this.capacidadeMaxima - this.cargaAtual}kg de capacidade.`;
    }
    
    this.cargaAtual += peso;
    return `📦 ${peso}kg embarcados com sucesso. Carga atual: ${this.cargaAtual}kg / ${this.capacidadeMaxima}kg.`;
  }
}

// --- 2. INTERFACE (MANIPULAÇÃO DO DOM) ---

// Instanciando os aviões
const meuJato = new JatoExecutivo("JT-001", "São Paulo", "Nova York");
const meuCargueiro = new VooCarga("CG-999", "Campinas", "Miami", 50000); 

// --- Controles do Jato Executivo ---
const telaJato = document.getElementById("tela-jato");
const btnDecolarJato = document.getElementById("btn-decolar-jato");
const btnPousarJato = document.getElementById("btn-pousar-jato");
const btnSuperOn = document.getElementById("btn-super-on");
const btnSuperOff = document.getElementById("btn-super-off");

btnDecolarJato.addEventListener("click", () => {
    telaJato.innerText = meuJato.decolar();
});

btnPousarJato.addEventListener("click", () => {
    telaJato.innerText = meuJato.pousar();
});

btnSuperOn.addEventListener("click", () => {
    telaJato.innerText = meuJato.ativarSupersonico();
});

btnSuperOff.addEventListener("click", () => {
    telaJato.innerText = meuJato.desativarSupersonico();
});

// --- Controles do Voo de Carga ---
const telaCarga = document.getElementById("tela-carga");
const btnEmbarcar = document.getElementById("btn-embarcar");
const inputPeso = document.getElementById("input-peso");

btnEmbarcar.addEventListener("click", () => {
    const pesoInformado = Number(inputPeso.value);
    
    if (pesoInformado <= 0) {
        telaCarga.innerText = "Por favor, insira um peso válido maior que zero.";
        return;
    }

    telaCarga.innerText = meuCargueiro.embarcarCarga(pesoInformado);
    inputPeso.value = ""; 
});