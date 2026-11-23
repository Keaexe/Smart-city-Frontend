import { useState } from 'react'
import './App.css'
import Theme from './context/Theme'
import TopBanner from './components/TopBanner';
import LeftBanner from './components/LeftBanner';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <Theme.Provider value={ theme }>
      <TopBanner setTheme={setTheme}/>
      <LeftBanner />
    </Theme.Provider>
  )
}

export default App
