import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { useAppDispatch } from "../stores/hooks"
import { useEffect } from "react";

const useSyncDataStore = <T>(queryOptions: UseQueryOptions<T> &{ action : (data:T)=>any | undefined}) =>{
    const dispatch = useAppDispatch()
    const query = useQuery<T>(
        {...queryOptions}
    )
    useEffect(
        ()=>{
            console.log("inside useSyncDataStore")
            if(query.data && queryOptions.action){
                dispatch(queryOptions.action(query.data.data))
            }
            
        },[query.data]
    )
    return query
}

export default useSyncDataStore