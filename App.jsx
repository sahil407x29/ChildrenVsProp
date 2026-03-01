
import {createRoot} from 'react-dom/client'
import AppleCounter  from './components/AppleCounter'

const App = () => {
    
return (
    <AppleCounter/>
)
}

const root = createRoot(document.getElementById('root'))
root.render(<App/>)
