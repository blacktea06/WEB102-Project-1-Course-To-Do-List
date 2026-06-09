function Card(props) { // props mean properties passed into a component
    return (
        <div className="card">
            <h2>{props.title}</h2>
            <p> {props.description}</p>
            <a href={props.link} target="_blank" rel="noreferrer">Learn Here!</a>
        </div>
    );

}

export default Card;