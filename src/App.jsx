import React, { useState } from 'react';

const App = () => {
  const [val, setVal] = useState('');
  const [items, setItems] = useState([]);

  function handleAdd() {
    if (val.trim() === '') {
      alert('Input should not be empty');
      return;
    }
    const newItem = {
      id: Date.now(),
      name: val.trim(),
      completed: false,
    };
    setItems((prev) => [...prev, newItem]);
    setVal('');
  }

  function handleDel(id) {
    const delItem = items.filter((item) => item.id !== id);
    setItems(delItem);
  }

  function handleTogg(id) {
    const togg = items.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setItems(togg);
  }

  return (
    <div>
      <h2>CheckBox Todo</h2>
      <input type="text" value={val} onChange={(e) => setVal(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            style={{ textDecoration: item.completed ? 'line-through' : 'none' }}
          >
            {item.name}
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => handleTogg(item.id)}
            />
            <button onClick={() => handleDel(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
