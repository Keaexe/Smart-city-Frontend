import { useState } from 'react'
import Theme from './context/Theme'
import { RouterProvider } from 'react-router/dom';
import router from './Router';
import { ConfigProvider, theme as antdTheme } from 'antd';

function App() {
  const [theme, setTheme] = useState('light');

  return (
    <Theme.Provider value={{ theme, setTheme }}>
      <ConfigProvider theme={{ algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm }}>
        <RouterProvider router={router}/>
      </ConfigProvider>
    </Theme.Provider>
  )
}

export default App
