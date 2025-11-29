import React from 'react'
import { Link } from 'react-router-dom'

const CardActores = ({ item }) => {
    return (
        <div className="col-6 col-sm-6 col-md-4 col-ls-3 col-xl-2 mb-4 wow fadeInUp" data-wow-delay="0.1s">
            <div className="card text-center h-100 team-item">
                <div className="team-img position-relative overflow-hidden">
                    <div className="card-header p-0">
                        <img src={`https://image.tmdb.org/t/p/original/${item.profile_path}`} alt={item.profile_path} className="card-img-top " />
                        <div className="team-social">
                            <Link to={`/peliculas/${item.id}/${item.name}`} href="#" className="btn btn-danger d-grid btn-sm">Peliculas</Link>
                        </div>
                    </div>
                </div>
                
                <div className="card-body text-center bg-secondary text-center p-4">
                    <p className="small text-white">
                        {item.name}
                        <br />
                        <span className="small ">{item.character}</span> <br />
                        <span className="small ">Popularidad: {item.popularity}</span>
                    </p>
                </div>
                
            </div>
        </div>
        
    )
}

export default CardActores