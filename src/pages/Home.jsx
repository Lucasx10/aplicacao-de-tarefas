import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TaskContext } from '../context/TaskContext';
import TaskList from '../components/TaskList';

const Home = () => {
	const { tasks, removeTask } = useContext(TaskContext);

	return (
		<div>
			<h1 className="header">Minhas Tarefas</h1>
			<div style={{marginBottom:12}}>
				<Link to="/add-task">+ Adicionar tarefa</Link>
			</div>
			<TaskList tasks={tasks} onDelete={removeTask} />
		</div>
	);
};

export default Home;
