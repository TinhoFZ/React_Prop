import '../../node_modules/bootstrap/dist/css/bootstrap.min.css'

function Avatar(props) {
    return(
        <div>
            <img className="rounded-circle" src={props.imagemDaPessoa} />
            <h4>{props.nomeDoUsuario}</h4>
        </div>
    )
}

export default Avatar;