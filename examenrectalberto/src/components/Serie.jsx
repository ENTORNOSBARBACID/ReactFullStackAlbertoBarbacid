import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { NavLink } from 'react-router-dom'

export default class Serie extends Component {

    url=Global.url
    state={
        serie:""
    }

    componentDidMount=()=>{
        this.loadSerie()
    }

    componentDidUpdate=(old)=>{
        if(old.id!==this.props.id){
            this.loadSerie()
        }
    }

    loadSerie=()=>{
        var request="api/series/"+this.props.id;

        axios.get(this.url+request).then(response=>{
            this.setState({
                serie:response.data
            })
            console.log(response.data)
        })
    }

  render() {
    return (
      <div className="text-center">
        <h1>Serie con id: {this.props.id}</h1>
        <hr></hr>
        <h1>{this.state.serie.nombre}</h1>
        <img src={this.state.serie.imagen} style={{width:"750px", height: "900px"}}></img>
        <h4>Puntuacion: {this.state.serie.puntuacion}</h4>
        <NavLink to={"/personajes/"+this.state.serie.idSerie} className="btn btn-success">Ver Personajes</NavLink>
      </div>
    )
  }
}
