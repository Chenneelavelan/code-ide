import axios from 'axios';

const API = axios.create({
    baseURL: "https://emkc.org/api/v2/piston"
})

export async function executeCode(code: string, language: string, version: string) {
    let response = await API.post("/execute", {
        language,
        version,
        files: [{ name: "main", content: code }]
    })

    return response.data;
    
}