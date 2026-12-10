import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// import Counter from './useStat.jsx'
// import ProfileForm from './forms'
// import Parent from './sharingState'
// import Posts from './fetchingData'
// import Appss from './reactRouter.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Parent /> */}
    {/* <Posts /> */}
    <App />
  </StrictMode>, 
)
