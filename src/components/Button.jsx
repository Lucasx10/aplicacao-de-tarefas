function Button(props) {
    const { children, onClick, className } = props;
    function manipularCliqueConferencia(event) {
        event.preventDefault();
        if (onClick) {
            onClick(event);
        }
    }

    return <button className={`btn btn-default ${className || ''}`} type={props.type} onClick={manipularCliqueConferencia}>{children}</button>
}

export default Button;