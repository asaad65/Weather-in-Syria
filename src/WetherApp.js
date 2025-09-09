
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import CardWether from '../src/CardWether'
import axios from 'axios';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch,useSelector } from 'react-redux';
 import { fitchWither } from './redux/WitherSlice';
import CircularProgress from '@mui/material/CircularProgress';
export default function WetherApp() {
      const { t, i18n } = useTranslation();
      const [City , setCity] = React.useState('Damascus');
      const dispatch = useDispatch()
       const response = useSelector(state => state.wither.date)
      const loding = useSelector(state => state.wither.loding )
      const error = useSelector(state => state.wither.error)
      useEffect(()=>{
          i18n.changeLanguage('ar')  
      },[])
     useEffect(()=>{
          dispatch(fitchWither(City))
    },[City,dispatch])
     
  return (
    <>
      <div style={{width:'100%',height:'50px',background:'#fff',position:'fixed',top:'0',color:'#1976d2',display:'flex',alignItems:'center',justifyContent:'center'}}>{t("Weather in Syria today")}</div>

    <div style={{background:'#2196f3' }}>

        <Box sx={{ minWidth: 120,marginTop: 10,marginInline:5, background:'#fff' }}>
        <FormControl fullWidth>
            <InputLabel id="demo-simple-select-label">{t("City")}</InputLabel>
            <Select
            label="City"
            value={City}
            onChange={(event)=>{setCity(event.target.value)}}
            >
            <MenuItem value='Damascus'>{t('Damascus')}</MenuItem>
            <MenuItem value='As-Suwayda'>{t("As-Suwayda")}</MenuItem>
            <MenuItem value='Aleppo'>{t("Aleppo")}</MenuItem>
            <MenuItem value='Homs'>{t("Homs")}</MenuItem>
            <MenuItem value='Hama'>{t("Hama")}</MenuItem>
            <MenuItem value='Latakia'>{t("Latakia")}</MenuItem>
            <MenuItem value='Quneitra'>{t("Quneitra")}</MenuItem>
            <MenuItem value='Daraa'>{t("Daraa")}</MenuItem>
            <MenuItem value='Idlib'>{t("Idlib")}</MenuItem>
            <MenuItem value='Raqqa'>{t("Raqqa")}</MenuItem>
            <MenuItem value='Deir ez-Zor'>{t("Deir ez-Zor")}</MenuItem>
            <MenuItem value='Al-Hasakah'>{t("Al-Hasakah")}</MenuItem>
            <MenuItem value='Tartus'>{t("Tartus")}</MenuItem>
            <MenuItem value='Rif Dimashq'>{t("Rif Dimashq")}</MenuItem>

            </Select>
        </FormControl>
        </Box>
        {(() => {
  if (loding) {
    return <CircularProgress disableShrink style={{ color: '#fff', marginTop: '50px' }} />;
  }

  if (error) {
    return (
      <div style={{ color: '#fff', marginTop: '50px', fontSize: '20px' }}>
        {i18n.language == 'ar'?("لا يوجد اتصال بالانترنت"):"No internet connection"}
      </div>
    );
  }

  if (response) {
    return <CardWether response={response} t={t} i18n={i18n} />;
  }
  return <CircularProgress disableShrink style={{ color: '#fff', marginTop: '50px' }} />;
})()}
    </div>
    </>
  );
}