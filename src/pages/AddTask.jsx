import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';
import { TaskContext } from '../context/TaskContext';

const AddTask = () => {
	const { addTask } = useContext(TaskContext);
	const navigate = useNavigate();

	const handleSubmit = (task) => {
		addTask(task);
		navigate('/');
	};

	return (
		<div>
			<h1 className="header">Adicionar Tarefa</h1>
			<TaskForm onSubmit={handleSubmit} />
		</div>
	);
};

export default AddTask;
