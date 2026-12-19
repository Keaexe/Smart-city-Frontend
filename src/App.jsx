import { RouterProvider } from 'react-router/dom';
import { useState } from 'react'
import { ConfigProvider, theme as antdTheme } from 'antd';
import enUS from 'antd/locale/en_US';
import frFR from 'antd/locale/fr_FR';
import { useTranslation } from 'react-i18next';

import Theme from './context/Theme'
import router from './Router';
import Login from './components/Login'
import { AuthContext } from "./context/Auth";
import CheckSession from './components/CheckSession';
import { useTranslation } from 'react-i18next';

function App() {
  const { i18n } = useTranslation();
  const [theme, setTheme] = useState('light');
  const [token, setToken] = useState(localStorage.getItem("access_token") || "");

  const logout = () => {
    localStorage.removeItem("access_token");
    setToken("");
  };

  return (
    <Theme.Provider value={{ theme, setTheme }}>
      <ConfigProvider locale={i18n.language === 'fr' ? frFR : enUS} theme={{ algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm }}>
        <AuthContext.Provider value={{logout}}>
          {
            token
            ?
            <CheckSession key={token} setToken={setToken}>
              <RouterProvider router={router}/>
            </CheckSession>
            :
            <Login setToken={setToken} />
          }
        </AuthContext.Provider>
      </ConfigProvider>
    </Theme.Provider>
  )
}

export default App
