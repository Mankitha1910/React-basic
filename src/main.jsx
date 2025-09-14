import React from 'react'
import {createRoot} from 'react-dom/client';
import './index.css'; 
const root=createRoot(document.getElementById('root'));
root.render(
  <div className='card'>
    <nav className='navbar'>
      <img src="./src/assets/react.svg" alt='React Logo' className='logo'/>
      <h1 className='heading'>Rules of JSX</h1>
    </nav>
    <ul className='list'> 
      <li>Must have parent element</li>
      <li>Close the tags properly</li>
      <li>Use className instead of class</li>
      <li>Use camelCase for attributes</li>
      <li>For Js use flower braces</li>
    </ul>

  </div>
);