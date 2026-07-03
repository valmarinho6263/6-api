import {useReducer, useEffect} from "react";
import axios from "axios";
const httpReducer = (state, action) => {
    switch(action.type){
        case "SEND":
        return {loading: true, error: null, data: null};
    case "SUCCESS":
        return {loading: false, error: null, data: action.responseData};
    case "ERROR":
        return {loading: false, error: action.errorMessage, data: null};
     default:
        return state;  } };
    const useHttp = (url, method = "GET", body = null, dependencies = [])=>{
    const [httpState, dispatchHttp] = useReducer(httpReducer, {
        loading: false,
        error: null,
        data: null
    });
    useEffect(() => {
        const fetchData = async () => {
        dispatchHttp({type: "SEND"});
        try {
        const response = await axios({url, method, data: body,});
        dispatchHttp({type: "SUCCESS", responseData: response.data});
        } catch (error) {
         dispatchHttp({type: "ERROR", errorMessage: "Algo deu errado!"});
        }
    };
        fetchData();
 }, [url, method,body] );

    return httpState;
};
        export default useHttp ;