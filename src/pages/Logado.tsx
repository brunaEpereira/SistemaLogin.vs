import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

import './Logado.css'

function Logado() {

    const navigate = useNavigate()

    const [usuario, setUsuario] = useState<any>()

    useEffect(() => {

        buscarUsuario()

    }, [])

    async function buscarUsuario() {

        const response = await axios.get(
            'http://localhost:8080/usuario/logado'
        )

        setUsuario(response.data)
    }

    function sair(){

        navigate('/')
    }

    return (

        <div className="container">

    <div className="dashboard">

        <div className="topo">

            <h1>Área Logada</h1>

            <button onClick={sair}>
                Sair
            </button>

        </div>

        {
            usuario &&

            <div className="info">

                <p>
                    Nome: {usuario.nome}
                </p>

                <p>
                    Email: {usuario.email}
                </p>

            </div>
        }

    </div>

</div>
)
}

export default Logado