import React from 'react'

const Footer = () => {
    return (
        <div className="container-fluid bg-secondary text-light footer mt-5 pt-5 wow fadeIn" data-wow-delay="0.1s">
            <div className="container py-5">
                <div className="row g-5">
                    <div className="col-lg-4 col-md-6">
                        <h4 className="text-uppercase mb-4">Contáctame</h4>
                        <div className="d-flex align-items-center mb-2">
                            <div className="btn-square bg-dark flex-shrink-0 me-3">
                                <span className="fa fa-map-marker-alt text-primary" />
                            </div>
                            <span>Carabobo, Venezuela</span>
                        </div>
                        <div className="d-flex align-items-center mb-2">
                            <div className="btn-square bg-dark flex-shrink-0 me-3">
                                <span className="fa fa-phone-alt text-primary" />
                            </div>
                            <span>+58 424-4141881</span>
                        </div>
                        <div className="d-flex align-items-center">
                            <div className="btn-square bg-dark flex-shrink-0 me-3">
                                <span className="fa fa-envelope-open text-primary" />
                            </div>
                            <span>jsalcedo542@gmail.com</span>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <h4 className="text-uppercase mb-4">Enlaces rápidos</h4>
                        <a className="btn btn-link" href="/">Tendencias En El Cine</a>
                        <a className="btn btn-link" href="/actores">Actores</a>
                        <a className="btn btn-link" href="mailto:jsalcedo542@gmail.com">Contáctame</a>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <h4 className="text-uppercase mb-4">Regístrate</h4>
                        <div className="position-relative mb-4">
                            <input className="form-control border-0 w-100 py-3 ps-4 pe-5" type="text" placeholder="Tu Correo Electrónico" />
                            <button type="button" className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2">Registrarse</button>
                        </div>
                        <div className="d-flex pt-1 m-n1">
                            <a className="btn btn-lg-square btn-dark text-primary m-1" href><i className="fab fa-twitter" /></a>
                            <a className="btn btn-lg-square btn-dark text-primary m-1" href><i className="fab fa-facebook-f" /></a>
                            <a className="btn btn-lg-square btn-dark text-primary m-1" href><i className="fab fa-youtube" /></a>
                            <a className="btn btn-lg-square btn-dark text-primary m-1" href><i className="fab fa-linkedin-in" /></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container">
                <div className="copyright">
                    <div className="row">
                        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                            © <a className="border-bottom" href="#">Javier Salcedo</a>, Casi todos los derechos reservados.
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            {/*/*** This template is free as long as you keep the footer author’s credit link/attribution link/backlink. If you'd like to use the template without the footer author’s credit link/attribution link/backlink, you can purchase the Credit Removal License from "https://htmlcodex.com/credit-removal". Thank you for your support. *** /*/}
                            Hecho en: <a className="border-bottom" >Venezuela 🇻🇪</a>
                            <br />Desarrollado por: <a className="border-bottom" href="mailto:jsalcedo542@gmail.com" target="_blank">Javier Salcedo</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Footer
