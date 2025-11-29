import React from 'react'
import { Link } from 'react-router-dom'
import FiltroGenerosCine from './FiltroGenerosCine'
import FiltroGenerosTv from './FiltroGenerosTv'

const Header = () => {
    return (
        <nav className="navbar navbar-expand-lg bg-secondary navbar-dark sticky-top py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
            <a href="index.html" className="navbar-brand ms-4 ms-lg-0">
                <h1 className="mb-0 text-primary text-uppercase">Ar Movie</h1>
            </a>
            <button type="button" className="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarCollapse">
                <div className="navbar-nav ms-auto p-4 p-lg-0">
                    <Link to={"/tendencias/tendenciasCine"} href="#" className="nav-item nav-link">Tendencias Cine</Link>
                    <div className="nav-item dropdown">
                        <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Generos Cine</a>
                        <div className="dropdown-menu m-0">
                            <FiltroGenerosCine/>
                        </div>
                    </div>
                    <div className="nav-item dropdown">
                        <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Generos Tv</a>
                        <div className="dropdown-menu m-0">
                            <FiltroGenerosTv/>
                        </div>
                    </div>
                    <Link to={"/actores"} href="#" className="nav-item nav-link">Actores</Link>
                </div>
                {/* <a href className="btn btn-primary rounded-0 py-2 px-lg-4 d-none d-lg-block">Appointment<i className="fa fa-arrow-right ms-3" /></a> */}
            </div>
        </nav>

    )
}

export default Header
