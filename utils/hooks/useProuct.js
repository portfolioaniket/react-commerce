import { useEffect, useState } from "react";
import { BASE_URL, ENDPOINTS } from "../constants/gloabl.const";

const useProduct = () => {
  const [data, setData] = useState(null);
  const fetchData = async () => {
    const data = await fetch(BASE_URL + ENDPOINTS.PRODUCT);
    const res = await data.json();
    setData(res);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return data;
};
export default useProduct;
