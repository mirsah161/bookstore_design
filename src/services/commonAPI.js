import axios from "axios";
import { data } from "react-router-dom";

const commonAPI = async(httpMethod, url, reqBody, reqHeader) => {
    const reqConfig = {
        method: httpMethod,
        url,
        data: reqBody,
        headers: reqHeader ? reqHeader : {} 
    }

     return await axios(reqConfig).then(res => {
        return res
    }).catch(err => {
        return err;
    })
}

export default commonAPI;