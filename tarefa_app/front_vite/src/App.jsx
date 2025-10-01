import './App.css'
import { TarefaForm } from './components/TarefaForm'
import { Header } from './components/ui/Header'
import { TarefaForm } from './components/TarefaForm'
function App() {

  return (
    <div className='container'>
      <Header />
      <main>
        <TarefaForm/>
        <div>Lista de tarefas </div>
      </main>
    </div>
  )
} 
