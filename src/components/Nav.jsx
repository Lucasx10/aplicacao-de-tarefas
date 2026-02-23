import { NavLink } from 'react-router-dom';

const Nav = () => {
  return (
    <aside className="sidebar">
      <h3>To-Do List</h3>
      <nav>
        <NavLink to="/" className={({isActive}) => isActive ? "tab-active nav-link" : "nav-link"}>Home</NavLink>
        <NavLink to="/add-task" className={({isActive}) => isActive ? "tab-active nav-link" : "nav-link"}>Adicionar Tarefa</NavLink>
      </nav>
    </aside>
  );
};

export default Nav;
