import { useState, useEffect } from "react";
import AppShell from "../components/layout/AppShell";
import { supabase } from "../supabase";

export default function Clientes() {
  const [clientes, setClientes] = useState<any[]>([]);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editandoIndex, setEditandoIndex] = useState<number | null>(null);

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [rua, setRua] = useState("");
  const [numero, setNumero] = useState("");
  const [cidade, setCidade] = useState("");

  // 🔥 BUSCAR CLIENTES DO BANCO
  async function buscarClientes() {
    const { data, error } = await supabase.from("clientes").select("*");

    if (error) {
      console.log("ERRO AO BUSCAR:", error);
    } else {
      setClientes(data || []);
    }
  }

  // 🔥 EXECUTA AO CARREGAR
  useEffect(() => {
    buscarClientes();
  }, []);

  function abrirFormularioParaNovo() {
    setNome("");
    setCpf("");
    setTelefone("");
    setEmail("");
    setRua("");
    setNumero("");
    setCidade("");
    setEditandoIndex(null);
    setMostrarFormulario(true);
  }

  function fecharFormulario() {
    setMostrarFormulario(false);
    setNome("");
    setCpf("");
    setTelefone("");
    setEmail("");
    setRua("");
    setNumero("");
    setCidade("");
    setEditandoIndex(null);
  }

  // 🔥 SALVAR NO BANCO
  async function salvarCliente() {
    if (!nome.trim()) {
      alert("O nome é obrigatório");
      return;
    }

    const { error } = await supabase.from("clientes").insert([
      {
        nome,
        cpf,
        telefone,
        email,
        rua,
        numero,
        cidade,
      },
    ]);

    if (error) {
      console.log("ERRO AO SALVAR:", error);
      alert("Erro ao salvar cliente");
      return;
    }

    alert("Cliente salvo com sucesso");

    await buscarClientes();
    fecharFormulario();
  }

  function removerCliente(index: number) {
    const novaLista = clientes.filter((_, i) => i !== index);
    setClientes(novaLista);
  }

  return (
    <AppShell>
      <div className="space-y-4">

        {/* TOPO */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Clientes</h2>
          <button
            onClick={abrirFormularioParaNovo}
            className="bg-blue-600 px-3 py-1 rounded-lg"
          >
            + Novo
          </button>
        </div>

        {/* FORMULÁRIO */}
        {mostrarFormulario && (
          <div className="bg-gray-900 p-4 rounded-lg space-y-2">

            <input
              type="text"
              placeholder="Nome *"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="Rua"
              value={rua}
              onChange={(e) => setRua(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="Número"
              value={numero}
              onChange={(e) => setNumero(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <input
              type="text"
              placeholder="Cidade"
              value={cidade}
              onChange={(e) => setCidade(e.target.value)}
              className="w-full p-2 rounded bg-black border border-gray-700"
            />

            <div className="flex gap-2">
              <button
                onClick={salvarCliente}
                className="bg-green-600 px-3 py-2 rounded-lg w-full"
              >
                Salvar
              </button>

              <button
                onClick={fecharFormulario}
                className="bg-gray-700 px-3 py-2 rounded-lg w-full"
              >
                Cancelar
              </button>
            </div>

          </div>
        )}

        {/* LISTA */}
        <div className="space-y-2">
          {clientes.map((cliente, index) => (
            <div
              key={index}
              className="bg-gray-900 p-3 rounded-lg flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{cliente.nome}</p>
                <p className="text-sm text-gray-400">CPF: {cliente.cpf}</p>
                <p className="text-sm text-gray-400">{cliente.telefone}</p>
                <p className="text-sm text-gray-400">{cliente.email}</p>
                <p className="text-sm text-gray-400">
                  {cliente.rua}, {cliente.numero} - {cliente.cidade}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  className="text-red-500"
                  onClick={() => removerCliente(index)}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </AppShell>
  );
}