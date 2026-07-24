import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

//recebendo o componente exportado
import { App } from './App' ;

createRoot(document.getElementById('root')!).render(
  //boa prática que roda seu código mais de uma vez só antes da build
  //inserção de componentes para a tela
  <StrictMode>
    <App/>
  </StrictMode>,
);
