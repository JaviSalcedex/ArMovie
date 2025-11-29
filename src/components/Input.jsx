import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Input = () => {

    const [txtbuscar, setTxtbuscar] = useState('');
    const navigate = useNavigate();
    const menejoTxt = (event) => {
        setTxtbuscar(event.target.value);
    };


    const manejoEnvio = (event) => {
        event.preventDefault();
        navigate('/busquedas', {
            state: txtbuscar,
        });

    };

    return (
        <form className="position-relative mt-4" onSubmit={manejoEnvio}>
            <input value={txtbuscar} onChange={menejoTxt} className="form-control bg-secondary text-white border-0 w-100 py-3 ps-4 pe-5" type="search" placeholder="Buscar" aria-label="Search"/>
            <button type="submit" className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2">Buscar</button>
        </form>

        
    )
}

export default Input
