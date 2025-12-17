/*
- Generics
- Type Guards
- Utility Types comuns em React
*/

// ==========================
// Generics
// ==========================

// Exemplo simples de Generic
function identidade<T>(valor: T): T {
  return valor;
}

// Generic com constraint
function tamanho<T extends { length: number }>(valor: T): number {
  return valor.length;
}

console.log(tamanho([1, 2, 3, 4]));

// ==========================
// Generic em tipos e interfaces
// ==========================

interface ApiResponse<T> {
  data: T;
  status: number;
}

interface Usuario {
  id: number;
  nome: string;
}

const resposta: ApiResponse<Usuario> = {
  data: { id: 1, nome: "Neymar" },
  status: 200,
};

// Alias genérico
type Lista<T> = T[];

const numeros: Lista<number> = [2, 3, 5, 6, 8];

// ==========================
// Generic em classes
// ==========================

class GenericService<T extends object> {
  constructor(public formData: T) {}

  changeField<K extends keyof T>(field: K, valor: T[K]): void {
    this.formData[field] = valor;
  }
}

const service = new GenericService<Usuario>({
  id: 20,
  nome: "Neymar",
});

service.changeField("nome", "Novo Nome");
service.changeField("id", 60);

console.log(service.formData);

// ==========================
// Generic com valor padrão
// ==========================

interface Teste<T = number> {
  id: T;
}

const testeNumero: Teste = { id: 1 };
const testeString: Teste<string> = { id: "abc" };

// ==========================
// Type Guards
// ==========================

// typeof
function processar(valor: string | number): string | number {
  if (typeof valor === "string") {
    return valor.toUpperCase();
  }

  return valor * 10;
}

// instanceof
class Admin {
  constructor(public acesso: boolean) {}
}

class UsuarioClasse {
  constructor(public nome: string) {}
}

function verificar(user: Admin | UsuarioClasse) {
  if (user instanceof Admin) {
    return user.acesso;
  }

  return user.nome;
}

// in
type Carro = { rodas: number };
type Barco = { velas: number };

function identificar(locomocao: Carro | Barco): "Carro" | "Barco" {
  if ("rodas" in locomocao) {
    return "Carro";
  }

  return "Barco";
}

console.log(identificar({ velas: 4 }));

// ==========================
// Utility Types
// ==========================

// Partial
interface UsuarioDTO {
  id: string;
  nome: string;
  email: string;
}

function updateUsuario(dados: Partial<UsuarioDTO>) {
  console.log(dados);
}

updateUsuario({ nome: "Novo nome" });

// Required
interface Config {
  cache?: boolean;
}

const config: Required<Config> = {
  cache: true,
};

// Pick
type UsuarioRequestDTO = Pick<UsuarioDTO, "nome" | "email">;

const userRequest: UsuarioRequestDTO = {
  nome: "Teste",
  email: "teste@email.com",
};

// Omit
type UsuarioResponseDTO = Omit<UsuarioDTO, "email">;

const userResponse: UsuarioResponseDTO = {
  id: "1",
  nome: "Teste",
};

// Record
type Status = "loading" | "success" | "error";

const mensagens: Record<Status, string> = {
  loading: "Carregando...",
  success: "Sucesso!",
  error: "Erro!",
};

// Utility combinados
type UpdateUserDTO = Partial<Pick<UsuarioDTO, "nome" | "email">>;

const updateUser: UpdateUserDTO = {};
