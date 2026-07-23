//componente
//exportando o componente
export function App() {
  console.log("oi");

  //o que retorna, é o que vai ser exibido na página
  return (
    //quando vai colocar o retorno do componente, ele deve ser um único bloco,
    //nesse caso é o react fragment, tag <> ou qualquer outra que englobasse todas as outras.
    <>
      <h1>Olá, mundo! (do app) </h1>
    </>
  );
}
