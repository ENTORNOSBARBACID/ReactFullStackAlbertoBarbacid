import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class Create extends Component {
    url=Global.url;
    state={
        series:[],
        personajes:[],
        status:false,
        selectS:"",
        selectP:""
    }
    idSerie=""
    cajaPersonajes=React.createRef();
    cajaSerie=React.createRef();

    componentDidMount=()=>{
        this.loadSeries();
        this.loadPersonajes();
    }

    loadSeries=()=>{
        var request="api/series"

        axios.get(this.url+request).then(response=>{
            this.setState({
                series:response.data
            })
        })
    }
    loadPersonajes=()=>{
        var request="api/personajes"

        axios.get(this.url+request).then(response=>{
            this.setState({
                personajes:response.data
            })
        })
    }

    selectSerie=()=>{
        this.state.series.forEach((e, index)=>{
            if(e.idSerie==this.cajaSerie.current.value)
                this.setState({
                    selectS:e
                })

        })
    }
    selectPersonaje=()=>{
        this.state.personajes.forEach((p, index)=>{
            if(p.idPersonaje==this.cajaPersonajes.current.value)
                this.setState({
                    selectP:p
                })

        })
    }


    updatePersonaje=(event)=>{
        event.preventDefault()
        var request="api/personajes/"+this.cajaPersonajes.current.value+"/"+this.cajaSerie.current.value;

        axios.put(this.url+request).then(response=>{
            console.log("modificado");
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
            <Navigate to={"/personajes/"+this.state.selectS.idSerie}></Navigate>
        }
        <h1>Update Personajes</h1>
        <form className='text-center' onSubmit={this.updatePersonaje}>
            <label>Introduce serie</label>
            <select class="form-control" ref={this.cajaSerie} onChange={()=>this.selectSerie()}>
                {
                    this.state.series.map((s, index)=>{
                        return (<option value={s.idSerie}>{s.nombre}</option>)
                    })
                }
            </select><br></br>


            <label>Introduce personaje</label>
            <select class="form-control" ref={this.cajaPersonajes} onChange={()=>this.selectPersonaje()}>
                {
                    this.state.personajes.map((p, index)=>{
                        return (<option value={p.idPersonaje}>{p.nombre}</option>)
                    })
                }
            </select><br></br>
            <button className='btn btn-success'>Modificar</button>
        </form>
        <div style={{display:"flex", justifyContent:"space-around", flexDirection:"row"}}>
            
                {
                    this.state.selectS &&
                    <div>
                        <h2>{this.state.selectS.nombre}</h2>
                        <img src={this.state.selectS.imagen} style={{width:"250px", height: "300px"}}></img>
                    </div>
                }
                {
                    this.state.selectP &&
                    <div>
                        <h2>{this.state.selectP.nombre}</h2>
                        <img src={this.state.selectP.imagen} style={{width:"250px", height: "300px"}}></img>
                    </div>
                }
        </div>
      </div>
    )
  }
}
