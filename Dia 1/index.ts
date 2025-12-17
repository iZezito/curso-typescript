/*
- Tipos primitivos e inferência
- Objetos e interfaces
- Funções tipadas
- Classes simples
*/

// ==========================
// Tipos primitivos
// ==========================

type PaymentStatus = "PENDING" | "EXPIRED" | "PAID";

let paymentStatus: PaymentStatus = "PENDING";

let id: number = 20;

// Evite isso em produção — exemplo didático
id = Number("Teste"); // NaN

let ativo: boolean = false;
let valorNulo: null = null;
let valorIndefinido: undefined = undefined;

console.log(id);

// ==========================
// Interfaces e tipos
// ==========================

interface Endereco {
  readonly rua: string;
  numero?: number;
  referencia?: string;
}

interface Pessoa {
  nome: string;
  idade: number;
}

type User = Pessoa & {
  id: number;
  endereco?: Endereco;
};

// ==========================
// Uso de tipos
// ==========================

const user: User = {
  id: 20,
  nome: "Teste",
  idade: 20,
};

console.log(Object.keys(user));

// ==========================
// Funções tipadas
// ==========================

function somar(a: number, b: number = 0): number {
  return a + b;
}

console.log(somar(10, 5));

// ==========================
// Classes
// ==========================

class Empregado {
  constructor(
    public nome: string,
    public cargo: string,
  ) {}

  apresentar(): void {
    console.log(`Olá, meu nome é ${this.nome} e sou ${this.cargo}`);
  }
}

const empregado = new Empregado("Neymar", "Jogador");
empregado.apresentar();

// ==========================
// Herança
// ==========================

class Animal {
  constructor(public nome: string) {}

  mover(): void {
    console.log("Andando...");
  }
}

class Gato extends Animal {
  miar(): void {
    console.log("Miau!");
  }
}

const gato = new Gato("Mingau");
gato.mover();
gato.miar();

// ==========================
// Classe abstrata
// ==========================

abstract class UserService {
  static salvar(): void {
    console.log("Usuário salvo!");
  }
}

UserService.salvar();
