import BotaoVerde from './components/BotaoVerde';
import CabecalhoLoja from './components/CabecalhoLoja';
import BotaoUniversal from './components/BotaoUniversal';
import CrachaVisitante from './components/CrachaVisitante';
import AvisoSistema from './components/AvisoSistema';
import ContadorLikes from './components/ContadorLikes';
import Disjuntor from './components/Disjuntor';
import CampoDigitacao from './components/CampoDigitacao';
import AcessoBancario from './components/AcessoBancario';
import SenhaSecreta from './components/SenhaSecreta';
import './App.css';

function App() {
    return (
        <main className='app'>
            <h1>Lista 2: Componentes React</h1>

            <section className='bloco'>
                <h2>Modulo 1: Componente</h2>
                <BotaoVerde />
                <CabecalhoLoja />
            </section>

            <section className='bloco'>
                <h2>Modulo 2: Props</h2>
                <div className='linha'>
                    <BotaoUniversal textoBotao='Cadastrar' />
                    <BotaoUniversal textoBotao='Entrar' />
                    <BotaoUniversal textoBotao='Recuperar Senha' />
                </div>
                <CrachaVisitante nome='Ana Silva' acesso='Administrador' />
                <AvisoSistema mensagem='Servidor em manutencao' corAlerta='crimson' />
            </section>

            <section className='bloco'>
                <h2>Modulo 3: useState</h2>
                <ContadorLikes />
                <Disjuntor />
                <CampoDigitacao />
            </section>

            <section className='bloco'>
                <h2>Modulo 4: Ternario + Estado</h2>
                <AcessoBancario />
                <SenhaSecreta />
            </section>
        </main>
    );
}

export default App;
