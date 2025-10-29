import React, { Component } from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {useParams} from "react-router-dom";
import Home from './components/Home';
import MenuComponent from './components/MenuComponent';
import Serie from './components/Serie';
import Personajes from './components/Personajes';
import Create from './components/Create';
import Update from "./components/Update"

export default class Router extends Component {
  render() {
    function SerieElement(){
        var {id}=useParams();
        return <Serie id={id}></Serie>
    }
    function PersonajeElement(){
        var {id}=useParams();
        return <Personajes id={id}></Personajes>
    }
    return (
        <BrowserRouter>
        <MenuComponent></MenuComponent>
            <Routes>
                <Route path="/" element={<Home></Home>}></Route>
                <Route path="/serie/:id" element={<SerieElement></SerieElement>}></Route>
                <Route path="/personajes/:id" element={<PersonajeElement></PersonajeElement>}></Route>
                <Route path="/create" element={<Create></Create>}></Route>
                <Route path="/update" element={<Update></Update>}></Route>
            </Routes>
        </BrowserRouter>
    )
  }
}
