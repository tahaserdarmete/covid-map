import {createAsyncThunk} from "@reduxjs/toolkit";
import {detailApi} from "../utils/api";
import axios from "axios";

export const getDetails = createAsyncThunk(
  "covid/getDetails",
  async (country) => {
    // ülkenin covid verilerini alacak isteği hazırla
    const req1 = detailApi.get(`/statistics`, {params: {country}});

    // ülkenin detay verilerini alacak isteği hazırla
    const req2 = axios.get(`https://restcountries.com/v3.1/name/${country}`);

    // Promise.all: API isteklerini paralel(aynı anda) atmamızı sağlar
    // api isteklerini aynı anda atarak sırayla senaryodaki zaman kaybını önlemek için api isteklerini aynı anda atıyoruz
    const [res1, res2] = await Promise.all([req1, req2]);

    // apiden gelen verileri değişkene aktar
    const covidData = res1.data.response[0];

    const countryData = res2.data[0];

    // ihtiyacımız olan verileri al
    const payload = {
      // covidData api den alınan veriler
      day: covidData?.day,
      cases: covidData?.cases?.total,
      deaths: covidData?.deaths?.total,
      tests: covidData?.tests?.total,

      // countryData api den alınan veriler
      country: countryData?.name?.common,
      continent: countryData?.region,
      population: countryData?.population,
      capital: countryData?.capital[0],
      currency: Object.entries(countryData?.currencies)?.[0]?.[1]?.name,
      flag: countryData?.flags,
    };

    // aksiyonun payloadını return et
    return payload;
  }
);
