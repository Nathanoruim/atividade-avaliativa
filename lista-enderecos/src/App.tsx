import { useState } from "react"
import "./App.css"

interface IEndereco {
  id: string
  nome: string
  rua: string
  numero: string
  cidade: string
  estado: string
  cep: string
  criadoEm: string
}

export function App() {
  const [nome, setNome] = useState<string>("")
  const [rua, setRua] = useState<string>("")
  const [numero, setNumero] = useState<string>("")
  const [cidade, setCidade] = useState<string>("")
  const [estado, setEstado] = useState<string>("")
  const [cep, setCep] = useState<string>("")

  const [enderecos, setEnderecos] = useState<IEndereco[]>([])
  const [erro, setErro] = useState<string>("")

  function cadastrarEndereco(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!nome || !rua || !numero || !cidade || !estado || !cep) {
      alert("Todos os campos são obrigatórios.")
      return
    }

    const novoEndereco: IEndereco = {
      id: crypto.randomUUID(),
      nome,
      rua,
      numero,
      cidade,
      estado,
      cep,
      criadoEm: new Date().toISOString(),
    }

    setEnderecos(prev => [...prev, novoEndereco])

    setNome("")
    setRua("")
    setNumero("")
    setCidade("")
    setEstado("")
    setCep("")
    setErro("")
  }

  return (
    <>
      <form className="card" onSubmit={cadastrarEndereco}>
        <h2>Cadastro de Endereço</h2>
        <div className="campo">
          <label>Rua</label>
          <input
            type="text"
            value={rua}
            onChange={e => setRua(e.target.value)}
            placeholder="Digite a rua"
          />
        </div>

        <div className="campo">
          <label>Número</label>
          <input
            type="text"
            value={numero}
            onChange={e => setNumero(e.target.value)}
            placeholder="Número da residência"
          />
        </div>

        <div className="campo">
          <label>Cidade</label>
          <input
            type="text"
            value={cidade}
            onChange={e => setCidade(e.target.value)}
            placeholder="Digite a cidade"
          />
        </div>

        <div className="campo">
          <label>Estado</label>
          <input
            type="text"
            value={estado}
            onChange={e => setEstado(e.target.value)}
            placeholder="Ex: SP, RJ, MG"
          />
        </div>

        <div className="campo">
          <label>CEP</label>
          <input
            type="text"
            value={cep}
            onChange={e => setCep(e.target.value)}
            placeholder="00000-000"
          />
        </div>

        {erro && <p className="erro">{erro}</p>}

        <button type="submit">Salvar</button>
      </form>

      <ul className="lista">
        {enderecos.map(endereco => (
          <li key={endereco.id} className="item-list">
            <strong>{endereco.nome}</strong><br />
            {endereco.rua}, {endereco.numero}<br />
            {endereco.cidade} - {endereco.estado}<br />
            CEP: {endereco.cep}
          </li>
        ))}
      </ul>
    </>
  )
}
