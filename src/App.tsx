import "./styles/theme.css";
import "./styles/global.css";
import { Heading } from "./components/Heading";

//componente
//exportando o componente
export function App() {
  console.log("oi");

  //o que retorna, é o que vai ser exibido na página
  return (
    //quando vai colocar o retorno do componente, ele deve ser um único bloco,
    //nesse caso é o react fragment, tag <> ou qualquer outra que englobasse todas as outras.
    <>
      <Heading/>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta mollitia
        aliquam exercitationem non veritatis similique nostrum, possimus
        consectetur nam necessitatibus voluptatibus dolore architecto, sapiente
        vitae, doloremque eligendi molestias harum aspernatur.
      </p>
    </>
  );
}
