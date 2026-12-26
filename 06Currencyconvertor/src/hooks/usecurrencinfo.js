import { useEffect , useState } from "react";

function useCurrencyinfo(currency){
    const[data, setdata] = useState({})
    useEffect( () => {
        fetch(`https://cdn.moneyconvert.net/api/latest.json ${currency}`)
        .then((res) => res.json())
        .then((res) => setdata(res[currency]))
        console.log(data);
    },  [currency])
    console.log(data);
    return data;
}
export default useCurrencyinfo;