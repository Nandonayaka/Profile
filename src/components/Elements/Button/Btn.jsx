const Bu = (props) =>{ 
  const { text, type = "button", variant, onClick = () => {} }  = props;
    return (
      <button type={type} className={`py-0.5 font-bold ${variant } `}
      onClick={() => onClick()}
      >
        {text}
      </button>
  
    ) 
  }

  export default Bu;