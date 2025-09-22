const Input = (props) => {
    const {type, placeholder, name} = props ;
    return (
        <input type={type} className="text-sm border border-gray-500 rounded-full w-full py-1 px-3.5"
            placeholder={placeholder}
            name={name}/>

    )
}

export default Input;