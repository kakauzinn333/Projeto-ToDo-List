import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [consultas, setConsultas] = useState([]);
  const [pagina, setPagina] = useState("cadastro");
  const [editando, setEditando] = useState(null);

  // Formulário
  const [nome, setNome] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [especialidade, setEspecialidade] = useState("");

  // Carregar do LocalStorage
  useEffect(() => {
    const dadosSalvos = JSON.parse(localStorage.getItem("consultas"));
    if (dadosSalvos) setConsultas(dadosSalvos);
  }, []);

  useEffect(() => {
    localStorage.setItem("consultas", JSON.stringify(consultas));
  }, [consultas]);

  const salvarConsulta = (e) => {
    e.preventDefault();

    if (editando !== null) {
      const atualizadas = [...consultas];
      atualizadas[editando] = {
        nome,
        data,
        hora,
        especialidade,
        concluida: consultas[editando].concluida,
      };
      setConsultas(atualizadas);
      setEditando(null);
    } else {
      setConsultas([
        ...consultas,
        { nome, data, hora, especialidade, concluida: false },
      ]);
    }

    setNome("");
    setData("");
    setHora("");
    setEspecialidade("");
    setPagina("listar");
  };

  const editarConsulta = (index) => {
    setEditando(index);
    const c = consultas[index];
    setNome(c.nome);
    setData(c.data);
    setHora(c.hora);
    setEspecialidade(c.especialidade);
    setPagina("cadastro");
  };

  const excluirConsulta = (index) => {
    const novaLista = consultas.filter((_, i) => i !== index);
    setConsultas(novaLista);
  };

  const alternarConcluida = (index) => {
    const novaLista = [...consultas];
    novaLista[index].concluida = !novaLista[index].concluida;
    setConsultas(novaLista);
  };

  return (
    <div className="container">
      <h1>Sistema de Agendamento Médico</h1>

      <div className="navigation">
        <button onClick={() => setPagina("cadastro")}>Cadastrar</button>
        <button onClick={() => setPagina("listar")}>Consultas</button>
      </div>

      {/* CADASTRO */}
      {pagina === "cadastro" && (
        <form className="form" onSubmit={salvarConsulta}>
          <label>Nome do Paciente:</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />

          <label>Data:</label>
          <input
            type="date"
            value={data}
            onChange={(e) => setData(e.target.value)}
            required
          />

          <label>Hora:</label>
          <input
            type="time"
            value={hora}
            onChange={(e) => setHora(e.target.value)}
            required
          />

          <label>Sintoma:</label>
          <input
            type="text"
            value={especialidade}
            onChange={(e) => setEspecialidade(e.target.value)}
            required
          />

          <button type="submit">
            {editando !== null ? "Salvar Alteração" : "Cadastrar"}
          </button>
        </form>
      )}

      {/* LISTAGEM */}
      {pagina === "listar" && (
        <div className="lista">
          {consultas.length === 0 ? (
            <p className="vazio">Nenhuma consulta registrada.</p>
          ) : (
            consultas.map((c, index) => (
              <div
                key={index}
                className={`card ${c.concluida ? "concluida" : ""}`}
              >
                <p>
                  <strong>Paciente:</strong> {c.nome}
                </p>
                <p>
                  <strong>Data:</strong> {c.data}
                </p>
                <p>
                  <strong>Hora:</strong> {c.hora}
                </p>
                <p>
                  <strong>Especialidade:</strong> {c.especialidade}
                </p>

                <div className="acoes">
                  <button
                    className="editar"
                    onClick={() => editarConsulta(index)}
                  >
                    Editar
                  </button>
                  <button
                    className="excluir"
                    onClick={() => excluirConsulta(index)}
                  >
                    Excluir
                  </button>

                  {/* NOVO BOTÃO DE CONCLUÍDO */}
                  <button
                    className="concluir"
                    onClick={() => alternarConcluida(index)}
                  >
                    {c.concluida ? "Reabrir" : "Concluir"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default App;
