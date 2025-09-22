import axios from "axios";

export const BackEnd = (callback) => {
    axios.get("http://127.0.0.1:8000/api/todos")
    .then((res) => {
        callback(res.data)
        console.log(res);
    }).catch((err) =>{
        console.log(err);
    });
}