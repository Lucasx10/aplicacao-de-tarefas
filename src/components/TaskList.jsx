import { Link } from 'react-router-dom';
import Button from './Button';

const TaskList = ({ tasks = [], onDelete }) => {
  if (!tasks.length) {
    return <p className="empty">Nenhuma tarefa encontrada.</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <div className='task'>
            <li key={task.id} className="task-item">
            <div>
                <div className="task-title">{task.title}</div>
                {task.description ? <div className="task-desc">{task.description}</div> : null}
            </div>
            <div className="actions">
                <Button className="btn-link"><Link to={`/edit/${task.id}`}>Editar</Link></Button>
                <Button className="btn btn-secondary" onClick={() => onDelete(task.id)}>Excluir</Button>
            </div>
            </li>
        </div>
      ))}
    </ul>
  );
};

export default TaskList;
