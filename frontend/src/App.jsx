import { useEffect, useState } from 'react';
import axios from 'axios';
import '../src/App.css';

function App() {

    const [notes, setNotes] = useState([]);

    const [titulo, setTitulo] = useState('');
    const [texto, setTexto] = useState('');

    const [editando, setEditando] = useState(null);

    const API = 'https://aula09dw.onrender.com/api/notes';

    // =========================
    // LISTAR NOTAS
    // =========================

    async function carregarNotas() {
        try {
            const response = await axios.get(API);
            setNotes(response.data);
        } catch (error) {
            console.error(error);
        }
    }

    // =========================
    // SALVAR / EDITAR
    // =========================

    async function salvarNota(e) {
        e.preventDefault();

        const nota = {
            titulo,
            texto
        };

        try {

            // EDITAR
            if (editando) {

                await axios.put(`${API}/${editando}`, nota);

                setEditando(null);

            } else {

                // CRIAR
                await axios.post(API, nota);
            }

            setTitulo('');
            setTexto('');

            carregarNotas();

        } catch (error) {
            console.error(error);
        }
    }

    // =========================
    // EXCLUIR
    // =========================

    async function excluirNota(id) {

        try {

            await axios.delete(`${API}/${id}`);

            carregarNotas();

        } catch (error) {
            console.error(error);
        }
    }

    // =========================
    // EDITAR
    // =========================

    function editarNota(nota) {

        setTitulo(nota.titulo);
        setTexto(nota.texto);

        setEditando(nota.id);
    }

    // =========================
    // CARREGA AO INICIAR
    // =========================

    useEffect(() => {
        carregarNotas();
    }, []);

    return (
        <div className="container">

            <h1>CRUD de Notas</h1>

            {/* FORMULÁRIO */}

            <form onSubmit={salvarNota}>

                <input
                    type="text"
                    placeholder="Título"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />

                <textarea
                    placeholder="Digite a nota"
                    value={texto}
                    onChange={(e) => setTexto(e.target.value)}
                ></textarea>

                <button type="submit">

                    {editando ? 'Atualizar Nota' : 'Salvar Nota'}

                </button>

            </form>

            {/* LISTA */}

            <div className="lista">

                {notes.map((nota) => (

                    <div className="card" key={nota.id}>

                        <h2>{nota.titulo}</h2>

                        <p>{nota.texto}</p>

                        <div className="acoes">

                            <button
                                onClick={() => editarNota(nota)}
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => excluirNota(nota.id)}
                            >
                                Excluir
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default App;