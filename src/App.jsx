import { useState } from 'react'
import './App.css'
import Theme from './context/Theme'
import { RouterProvider } from 'react-router/dom';
import router from './Router';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <Theme.Provider value={{ theme, setTheme }}>
      <RouterProvider router={router}/>
    </Theme.Provider>
  )
}

export default App
