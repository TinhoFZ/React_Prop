import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import Avatar from './components/Avatar.tsx'
import pessoa1 from './assets/img/pessoa_1.jpg'
import pessoa2 from './assets/img/pessoa_2.jpg'
import pessoa3 from './assets/img/pessoa_3.jpg'

function App() {
  return (
    <div className='container mt-3'>
      <div className='row'>
        <div className='col'>
          <Avatar
            imagemDaPessoa={pessoa1}
            nomeDoUsuario="Pessoa 1" 
          />
        </div>

        <div className='col'>
          <Avatar
            imagemDaPessoa={pessoa2}
            nomeDoUsuario="Pessoa 2" 
          />
        </div>

        <div className='col'>
          <Avatar
            imagemDaPessoa={pessoa3}
            nomeDoUsuario="Pessoa 3"
          />
        </div>
      </div>
    </div>
  )
}

export default App