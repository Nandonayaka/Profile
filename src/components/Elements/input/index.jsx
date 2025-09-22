import Input from "./input"
import Label from "./label"


const Index = (props) => {
    const {label, name, type, placeholder} = props;
    return(
        <div className="mb-6"> 
            <Label name={name} label={label} ></Label>
            <Input type={type} name={name} placeholder={placeholder} />
            
          </div> 
    )
}

export default Index; 