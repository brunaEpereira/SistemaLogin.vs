import { useState } from 'react'
import axios from 'axios'
import {
    Link,
    useNavigate
} from 'react-router-dom'

import './Login.css'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    async function Login() {
        
        const usuario = {
            email,
            senha
        }

        const response = await axios.post(
            'http://localhost:8080/usuario/login',
            usuario
        )

        alert (response.data)

        if(response.data === 'login realizado') {

            navigate('/logado')
        }
    }

    return (

        <div className="container">

            <div className="card">

                <h1> Bem-vindo</h1>

                <p>
                    Faça login para continuar
                </p>

                <input
                 placeholder="Email"
                 onChange={(e) =>
                    setEmail(e.target.value)}
                />

                <input
                 type="password"
                 placeholder="Senha"
                 onChange={(e) =>
                    setSenha(e.target.value)}
                />

                <button onClick={Login}>
                    Entrar 
                </button>

                <Link to="/Cadastro">
                 Criar conta
                </Link>

            </div>

        </div>
    )
}

export default Login 