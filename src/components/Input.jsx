function Input(props) {
    const { value, onChange, placeholder, required  } = props;

    function manipularMudanca(event) {
        if (onChange) {
            onChange(event.target.value);
        }
    }

    return (
        <div>
            <label className="">
                {placeholder}
                {required && <span className="input-required">*</span>}
                <div>
                    <input type={props.type} className="input" name={props.name} placeholder={placeholder} value={value} onChange={(e) => manipularMudanca(e)} required={required}/>
                </div>
            </label>
        </div>
    )
}

export default Input;