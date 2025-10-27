import { useState } from "react";
import { FaPlus, FaEdit, FaWindowClose} from 'react-icons/fa'
import '../css/base.css'

function Base() {
    const [novaTask, setNovaTask] = useState('')
    const [item, setItem] = useState([])
    const [index, setIndex] = useState(-1)

    const handleSubmit = (e) => {
        e.preventDefault()

        if(item.indexOf(novaTask) !== -1){
            
            alert('nao pode ser a mesma tarefa')
          return  
        }
        
        if(novaTask === '') {
            alert('nao pode ser vazia')
            return
        }
        if(index === -1){

            setItem([...item, novaTask])
            setNovaTask('')
        }else{
            const novasTarefas = [...item]

            novasTarefas[index] = novaTask

            setItem(novasTarefas)
            setNovaTask('')
            setIndex(-1)
        }
    }

    const handleDelete = (e, index) => {
        const itemDelete = [...item]
        itemDelete.splice(index, 1)

        setItem(itemDelete)
    }

    const handleEdit = (e, index) => {
        const i = index
        setNovaTask(item[i])
        setIndex(i)

    }

    const handleChange = (e) =>{
        
        const tarefa = e.target.value
        setNovaTask(tarefa)

    }

    return(
        <div className="container">
            <h1>Lista de Tarefa</h1>

            <form action="#" onSubmit={handleSubmit}>

                <input 
                    type="text" 
                    onChange={handleChange}
                    value={novaTask}
                />

                <button type="submit">
                    <FaPlus/>
                </button>
            </form>

            <ul className="tarefas">

                {item.map((task, index) => (
                    <li key={task}>
                        {task}
                        <span className="btn">

                            <span><FaEdit onClick={(e) => handleEdit(e, index)}/></span>
                            <span><FaWindowClose onClick={(e) => handleDelete(e, index)}/></span>
                        </span>
                    </li>
                ))}

            </ul>
        </div>
    )

}

export default Base