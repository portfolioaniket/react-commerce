import { useEffect, useState } from "react";
import { BASE_URL, ENDPOINTS } from "../constants/gloabl.const";

const useProductDetail = (id) => {
  const [data, setData] = useState(null);
  const fetchData = async () => {
    const data = await fetch(BASE_URL + ENDPOINTS.PRODUCT + "/" + id);
    const res = await data.json();
    setData(res);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return data;
};
export default useProductDetail;
