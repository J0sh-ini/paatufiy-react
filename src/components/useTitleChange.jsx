import { useEffect } from "react";
export default function useTitleChange(title)
{
    useEffect(()=>{
        document.title=title;
    },[title])
}