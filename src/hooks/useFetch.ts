import axios, { AxiosError } from "axios";
import { useEffect, useState } from "react"



interface FetchState<T>{
    data: T | null ,
    loading: boolean ,
    error: string | null    
}


export function useFetch<T>(url: string): FetchState<T> {
    const [state, setState ] =
     useState<FetchState<T>>({data: null,loading: true, error: null        
     });



     //useEffect to make fetch request goes here
        
  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        setState({ data: null, loading: true, error: null });
        const response = await axios.get<T>(url);

        if (isMounted) {
          setState({data: response.data,loading: false,error: null,
          });
        }
      } 
      
      catch (err) {

        if (isMounted) {
          const errorMessage = err instanceof AxiosError? err.response?.data?.message || err.message: "Unknown error";

          setState({ data: null,loading: false,error: errorMessage,
          });
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return state;
}



     




