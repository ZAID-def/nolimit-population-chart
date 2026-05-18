import { useState, useEffect } from "react";
import axios from "axios";

const usePopulationData = (startYear, endYear) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const url = `https://api.worldbank.org/v2/country/US/indicator/SP.POP.TOTL?date=${startYear}:${endYear}&format=json`;

    axios
      .get(url)
      .then((res) => {
        const raw = res.data[1];    //mengambil array 5 data di atas
        if (!raw) { setData([]); return; }  //jika tidak ada data, maka setData akan kosong
        const sorted = raw
          .map((item) => ({ year: item.date, population: item.value })) //mengubah data menjadi format yang sesuai
          .sort((a, b) => a.year - b.year);   //mengurutkan data berdasarkan tahun
        setData(sorted); 
      })
      .catch((err) => {
        console.error("Gagal fetch data:", err);   
        setError("Gagal mengambil data.");
      })
      .finally(() => setLoading(false));

  }, [startYear, endYear]);

  return { data, loading, error };
};

export default usePopulationData; 