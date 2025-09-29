import logo from './logo.svg';
import './App.css';


import React from 'react';

export default function App(props) {
  return (
    <div style={{ padding: 12, border: '1px solid #ddd' }}>
      <h3>React Remote</h3>
      <pre>{JSON.stringify(props, null, 2)}</pre>
    </div>
  );
}
