import { Quiz, Pergunta, Alternativa } from "../Quizes/types";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

type Props = {
    quiz?: Quiz;
};

function CreateQuiz(_: Props) {
    const [quiz, setQuiz] = useState<Quiz>({ id: 0, titulo: '', imgUrl: '', perguntas: []});
    // const [quiz, setQuiz] = useState<Quiz>();

    const location = useLocation();

    useEffect(() => {
        if (location.state) {
            const stateQuiz = location.state as Quiz;
            // setQuiz({
            //     titulo: stateQuiz.titulo.value || ""
            //     // imagem: stateQuiz.imagem || ""
            // });
        }
    }, [location.state]);
    
    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        console.log("Quiz enviado:", quiz);
    };
    
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuiz(prev => ({ ...prev, titulo: e.target.value }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            setQuiz(prev => ({ ...prev, imagem: files[0].name }));
        }
    };

    const handleAddPergunta = (e?: React.MouseEvent<HTMLButtonElement>) => {
        e?.preventDefault();
        setQuiz(prev => ({ ...prev,
            perguntas: [...prev.perguntas, { id: 0, corpo: "", alternativas: []} as Pergunta  ]
        }));
        console.log(quiz)
    };

    const handleAddAlternativa = (
        index: number,
        e?: React.MouseEvent<HTMLButtonElement>
    ) => {
        e?.preventDefault();
        setQuiz(prev => ({
            ...prev,
            perguntas: prev.perguntas.map((p, i) =>
                i === index
                    ? {
                        ...p,
                        alternativas: [
                            ...p.alternativas,
                            { id: 0, descricao: "", pontuacao: 0 }  as Alternativa
                        ]
                    }
                    : p
            )
        }));
        console.log(quiz);
    };


    return (
        <div className="quiz-edit">
            <form
                // onSubmit={handleSubmit}
            >
                <div className="quiz-section">
                    <label htmlFor="quiz-name">Titulo</label>
                    <input
                        className="quiz-name"
                        type="text"
                        value={quiz.titulo}
                        // onChange={handleTitleChange}
                    />
                </div>
                <div className="pergunta-section">
                    <div>
                        <button
                        id="add_pergunta"
                        className="addPergunta"
                        onClick={handleAddPergunta}
                        >
                            Adicionar Pergunta
                        </button>
                    </div>
                    {quiz.perguntas &&  quiz.perguntas.map((pergunta, index) => (
                        <div key={index} className="pergunta-item">
                            <label htmlFor={`pergunta-desc-${index}`}>Pergunta</label>
                            <input
                                id={`pergunta-desc-${index}`}
                                className="pergunta-name"
                                type="text"
                                value={pergunta.corpo}
                                // onChange={(e) => handleTitleChange(e, index)}
                            />
                            <div className="alternativas-section">
                                <div>
                                    <button
                                        id="add_alternativa"
                                        className="addalternativa"
                                        onClick={(e) => handleAddAlternativa(index, e)}
                                    >
                                        Adiciona Alternativa
                                    </button>
                                </div>
                                {quiz.perguntas[index].alternativas &&  quiz.perguntas[index].alternativas.map((alternativa, indexAlternativa) => (
                                    <div key={index} className="alternativa-item">
                                        <label htmlFor={`alternativa-desc-${indexAlternativa}`}>Alternativa</label>
                                        <input
                                            id={`alternativa-desc-${indexAlternativa}`}
                                            className="desc"
                                            type="text"
                                            value={alternativa.descricao}
                                            // onChange={(e) => handleTitleChange(e, index)}
                                        />
                                        <label htmlFor={`alternativa-pontuacao-${indexAlternativa}`}>Pontuacao</label>
                                        <input
                                            id={`alternativa-pontuacao-${indexAlternativa}`}
                                            className="pontuacao"
                                            type="number"
                                            min="0" max="1"
                                            value={alternativa.pontuacao}
                                            // onChange={(e) => handleTitleChange(e, index)}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </form>
        </div>
    );
  }


export default CreateQuiz;

