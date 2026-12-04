import './App.css'
import BuscarEquipamentos from './components/BuscarEquipamentos'

function App() {
  return (
    <div className="aplicativo">
      <header className="cabecalho">
        <div className="marca">
          <span className="simbolo" aria-hidden="true">M</span>
          <span>MoviLar</span>
        </div>
        <p className="subtitulo">Cuidado e mobilidade</p>
      </header>

      <main className="conteudo">
        <section className="introducao">
          <p className="rotulo">Catálogo MoviLar</p>
          <h1>Equipamentos para cuidado e mobilidade</h1>
          <p>
            Explore opções de equipamentos médicos para apoiar o cuidado,
            o conforto e a mobilidade no dia a dia.
          </p>
        </section>
        <BuscarEquipamentos />
      </main>
    </div>
  )
}

export default App