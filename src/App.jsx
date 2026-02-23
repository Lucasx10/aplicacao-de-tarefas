import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import EditTask from './pages/EditTask';
import Nav from './components/Nav';
import { TaskProvider } from './context/TaskContext';
import './styles.css';

const App = () => {
  return (
    <Router>
      <TaskProvider>
        <div className="app-layout">
          <Nav />
          <main className="main">
            <Routes>
              <Route exact path="/" element={<Home />} />
              <Route path="/add-task" element={<AddTask />} />
              <Route path="/edit/:id" element={<EditTask />} />
            </Routes>
          </main>
        </div>
      </TaskProvider>
    </Router>
  );
};

export default App;