import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import Login from './pages/Login';
import Cadastro from './pages/Cadastro';
import Logado from './pages/Logado'

function App() {

    return (

        <BrowserRouter>

        <Routes>

            <Route
            path="/"
            element={<Login />}
            />   
            
            <Route
            path="/cadastro"
            element={<Cadastro />}
            />

            <Route
            path="logado"
            element={<Logado />}
            />


        </Routes>
        
        </BrowserRouter>
    )
}

export default App