import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
// export const fitchWither = createAsyncThunk('witherApi', async (City)=>{
//     const coordinates = {
//     'Damascus': { lat: 33.5, lon: 36.2 },
//     'As-Suwayda': { lat: 32.7, lon: 36.6 },
//     'Aleppo': { lat: 36.2, lon: 37.1 },
//     'Homs': { lat: 34.7, lon: 36.7 },
//     'Hama': { lat: 35.1, lon: 36.7 },
//     'Latakia': { lat: 35.5, lon: 35.7 },
//     'Quneitra': { lat: 33.1, lon: 35.8 },
//     'Daraa': { lat: 32.6, lon: 36.1 },
//     'Idlib': { lat: 35.9, lon: 36.6 },
//     'Raqqa': { lat: 35.9, lon: 39.0 },
//     'Deir ez-Zor': { lat: 35.3, lon: 40.1 },
//     'Al-Hasakah': { lat: 36.4, lon: 40.7 },
//     'Tartus': { lat: 34.8, lon: 35.8 },
//     'Rif Dimashq': { lat: 33.5, lon: 36.4 }
//   }
//     const param = coordinates[City]
//     const response = await  axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${param.lat}&lon=${param.lon}&appid=0ff2b407acdf85879bf20e073f4981df`)
//     const tempContenr = response.data.main
//             const temp = Math.round(tempContenr.temp - 273.15) 
//             const tempMax = Math.round(tempContenr.temp_max - 273.15 )
//             const tempMin = Math.round(tempContenr.temp_min - 273.15 )
//             const weather = response.data.weather[0].description
//             const date = new Date(response.data.dt * 1000)
//             const yare = date.getFullYear()
//             const day = date.getDate() 
//             const month = date.getMonth() + 1
//              const iconCode = response.data.weather[0].icon;
//              const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

//              return {temp,tempMax,tempMin,weather,name:City,yare,month,day,iconUrl}

// })
export const fitchWither = createAsyncThunk('weatherApi', async (City, { rejectWithValue }) => {
       const coordinates = {
    'Damascus': { lat: 33.5, lon: 36.2 },
    'As-Suwayda': { lat: 32.7, lon: 36.6 },
    'Aleppo': { lat: 36.2, lon: 37.1 },
    'Homs': { lat: 34.7, lon: 36.7 },
    'Hama': { lat: 35.1, lon: 36.7 },
    'Latakia': { lat: 35.5, lon: 35.7 },
    'Quneitra': { lat: 33.1, lon: 35.8 },
    'Daraa': { lat: 32.6, lon: 36.1 },
    'Idlib': { lat: 35.9, lon: 36.6 },
    'Raqqa': { lat: 35.9, lon: 39.0 },
    'Deir ez-Zor': { lat: 35.3, lon: 40.1 },
    'Al-Hasakah': { lat: 36.4, lon: 40.7 },
    'Tartus': { lat: 34.8, lon: 35.8 },
    'Rif Dimashq': { lat: 33.5, lon: 36.4 }
  }
  try {
    const param = coordinates[City];
    const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${param.lat}&lon=${param.lon}&appid=0ff2b407acdf85879bf20e073f4981df`);

    const tempContenr = response.data.main;
    const temp = Math.round(tempContenr.temp - 273.15);
    const tempMax = Math.round(tempContenr.temp_max - 273.15);
    const tempMin = Math.round(tempContenr.temp_min - 273.15);
    const weather = response.data.weather[0].description;
    const date = new Date(response.data.dt * 1000);
    const yare = date.getFullYear();
    const day = date.getDate();
    const month = date.getMonth() + 1;
    const iconCode = response.data.weather[0].icon;
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return { temp, tempMax, tempMin, weather, name: City, yare, month, day, iconUrl };
  } catch (error) {
    return rejectWithValue(error.response?.data || 'Unknown error');
  }
});
const initialState = {
    date : null,
    loding : false,
    error : null
}

export const WitherSlice = createSlice({
    name:'wither',
    initialState,
    reducers:{},
    extraReducers(builder){
        builder
        .addCase(fitchWither.pending , (state) =>{
           state.loding = true 
        })
        .addCase(fitchWither.fulfilled , (state,action)=>{
             state.loding = false
             state.date = action.payload 
        })
        .addCase(fitchWither.rejected,(state,action)=>{
           state.loding = false 
           state.error = action.payload
            state.date = null;
        })
    }
})


export default WitherSlice.reducer 