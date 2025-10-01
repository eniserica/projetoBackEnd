import './style.css'

export function TarefaForm(){
    return(
        <form className='form-tarefa'>
            <h3>Cadastro de Atividades</h3>
            <label htmlFor='titulo'>Título da tarefa</label>
            <input
                type='text'
                id = 'titulo'
                name = 'titulo'
                placeholder='Ex.: Estudar JavaScript'
            />

            <label htmlFor='descricao'>Descreva sua Tarefa</label>
            <textarea 
                name = ""
                id = ""
                placeholder='O que é preciso para realizar essa tarefa'
            >
            </textarea>

            <label htmlFor='data_prazo'>Defina a data limite:</label>
            <input 
                type='date'
                name = "data_prazo"
                id= "data_prazo"
            />

            <input type = "submit" value = "Cadastrar Tarefa"/>
        </form>
    )
}

