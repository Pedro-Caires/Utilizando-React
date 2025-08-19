function App() {

  // Declaração de variáveis
  let nome = "FIAP";
  let apelido = "FIAPINHO";
  let novoNOME = nome.toUpperCase();
  
  // Criando função
  function soma(valor1, valor2) {
    return valor1 + valor2;
  }

  // Arrow function
  const desconto = (valor3, valor4) => {
    return valor3 - valor4;
  }

  function enviar() {
    alert(`Seja bem-vindo ${nome}`);
  }

  return (
    <>
      <h1>Seja Bem-Vindo {novoNOME} {apelido}</h1>
      <p>A soma da função é: {soma(10, 8)}</p>
      <p>O desconto da Arrow Function é: {desconto(90, 30)}</p>
      <button onClick={enviar}>Clique Aqui</button>
    </>
  )
}

export default App;
