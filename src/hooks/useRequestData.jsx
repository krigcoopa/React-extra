import { useState } from "react"
import axios from "axios"

const useRequestData = () => {

    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)

    const makeRequest = async (url, method = "GET", options = {} ) => {
        const { body = null, headers = {}, params = {}, apiKey = null } = options;
        setIsLoading(true);
        setError(null);

        await new Promise(resolve => setTimeout(resolve, 1500))

        const combinedHeaders = { ...headers };
        if (apiKey) {
            combinedHeaders ["Authorization"] = `Bearer ${ apiKey }`;
        }

        try {
            const config = {
                method,
                url,
                headers: combinedHeaders,
                params,
                data: body,
            };

            const response = await axios(config)

            setData(response.data)
            
        } catch (err) {
            console.error("API error:", err)
            setError(err.response?.data?.message || err.message || "Unknown error")
            setData(null)
            
        } finally {
            setIsLoading(false)
        }
    };


    return { 
        makeRequest, data, isLoading, error
    }
}

export default useRequestData