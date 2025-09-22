const Label = (props) => {
    const {name, label} = props ;
    return (
        <label htmlFor={name} className="text-sm font-bold mr-1.5 block mb-1.5">
        {label}
      </label>
    )
}

export default Label;