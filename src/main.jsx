import React from 'react';import {createRoot} from 'react-dom/client';import App from './App.jsx';import './styles.css';
class Safe extends React.Component{state={e:null};static getDerivedStateFromError(e){return{e}}render(){return this.state.e?<pre style={{padding:'1rem',color:'#f0a30a',whiteSpace:'pre-wrap'}}>Something went wrong: {String(this.state.e)}</pre>:this.props.children}}
createRoot(document.getElementById('root')).render(<Safe><App/></Safe>);
