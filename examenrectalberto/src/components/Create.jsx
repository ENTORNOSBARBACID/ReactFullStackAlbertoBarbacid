import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class Create extends Component {
    url=Global.url;
    state={
        series:[],
        status:false
    }
    cajaNombre=React.createRef();
    cajaImagen=React.createRef();
    cajaSerie=React.createRef();

    componentDidMount=()=>{
        this.loadSeries()
    }

    loadSeries=()=>{
        var request="api/series"

        axios.get(this.url+request).then(response=>{
            this.setState({
                series:response.data
            })
        })
    }

    createPersonaje=(event)=>{
        event.preventDefault()
        var request="api/personajes";

        var newPersonaje={
            idPersonaje:0,
            nombre:this.cajaNombre.current.value,
            imagen:this.cajaImagen.current.value,
            idSerie:Number(this.cajaSerie.current.value)
        }

        axios.post(this.url+request, newPersonaje).then(response=>{
            console.log("creado");
            this.setState({
                status:true
            })
        })

    }

  render() {
    return (
      <div>
        {
            this.state.status&&
            <Navigate to={"/personajes/"+this.cajaSerie.current.value}></Navigate>
        }
        <h1>Create Personaje</h1>
        <form className='text-center' onSubmit={this.createPersonaje}>
            <label>Introduce nombre</label>
            <input type="text" className='form-control' ref={this.cajaNombre}></input>
            <label>Introduce imagen</label>
            <input type="text" className='form-control' ref={this.cajaImagen}></input>
            <label>Introduce serie</label>
            <select class="form-control" ref={this.cajaSerie}>
                {
                    this.state.series.map((s, index)=>{
                        return (<option value={s.idSerie}>{s.nombre}</option>)
                    })
                }
            </select><br></br>
            <button className='btn btn-success'>Crear</button>
        </form>
      </div>
    )
  }
}
