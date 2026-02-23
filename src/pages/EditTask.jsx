import { useContext } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { TaskContext } from '../context/TaskContext';

const EditTask = () => {
  const { id } = useParams();
  const { tasks, editTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const task = tasks.find(t => String(t.id) === String(id));

  if (!task) return <div className="empty">Tarefa não encontrada.</div>;

  const handleSubmit = (updated) => {
    editTask(updated);
    navigate('/');
  };

  return (
    <div>
      <h1 className="header">Editar Tarefa</h1>
      <TaskForm initial={task} onSubmit={handleSubmit} />
    </div>
  );
};

export default EditTask;
