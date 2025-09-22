import React from "react";
import Bu from "../Elements/Button/Btn";

class Counter extends React.Component{

    constructor(props){
        super(props);
        this.state = {
            count: 0,
        
        };
    }

    render() {
        return(
            <div className="flex items-center justify-center my-2.5 mb-[30%] ">
                <h1>{this.state.count}</h1>
                <Bu text="+" variant="bg-blue-400 mx-3 w-10  "
                 onClick={() => this.setState({count: this.state.count + 1})}>
                    
                 </Bu>
            </div>
        )
    }
}

export default Counter;