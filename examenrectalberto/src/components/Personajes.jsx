import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class Personajes extends Component {
    url=Global.url;
    state={
        personajes:[]
    }

    componentDidMount=()=>{
        this.loadPersonajes()
    }

    loadPersonajes=()=>{
        var request="api/personajes";

        axios.get(this.url+ request).then(response=>{
            this.setState({
                personajes: response.data
            })
        })
    }
  render() {
    return (
      <div>
        <h1>Personajes</h1>
        <NavLink className="btn btn-danger" to={"/serie/"+this.props.id}>Volver</NavLink>
        <table className='table table-bordered text-center'>
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {
                    this.state.personajes.map((p, index)=>{
                        if(p.idSerie==this.props.id){
                            console.log(p.idSerie)
                            return(
                                <tr key={index}>
                                    <td>{p.nombre}</td>
                                    <td><img src={p.imagen} style={{width:"250px", height: "300px"}}></img></td>
                                </tr>
                            )
                        }
                    })
                }
            </tbody>
        </table>
      </div>
    )
  }
}
