import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { store } from '../redux/store'
import MainContext from '../context/MainContext.jsx'
import { setUpNotifications } from 'reapop'

// reapop default settings (app start hote hi ek baar)
setUpNotifications({
  defaultProps: {
    position: 'top-right',
    dismissible: true,
    dismissAfter: 3000,
  },
})

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={store}>
      <MainContext>
        <StrictMode>
          <App />
        </StrictMode>
      </MainContext>
    </Provider>
  </BrowserRouter>
)
