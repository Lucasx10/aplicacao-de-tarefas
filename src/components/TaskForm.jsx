import React, { useState, useEffect } from 'react';
import Input from './Input';

const TaskForm = ({ onSubmit, initial = null }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (initial) {
      setTitle(initial.title ?? '');
      setDescription(initial.description ?? '');
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
        return;
    }
    const payload = { title: title.trim(), description: description.trim() };
    if (initial && initial.id !== undefined) {
      payload.id = initial.id;
    }
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <div className="form-group">
        <Input id="task-title" placeholder="Título da tarefa" name="title" label="Título" value={title} onChange={setTitle} required/>
      </div>
      <div className="form-group">
        <label className="">
          Descrição (opcional)
          <div>
            <textarea
              id="task-desc"
              name="description"
              className="textarea"
              placeholder="Descrição da tarefa"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </label>
      </div>
      <button type="submit" className="btn">Salvar</button>
    </form>
  );
};

export default TaskForm;
