import Button from '@mui/material/Button';
import './CardWether.css'
export default function CardWether({response,t,i18n}) {
    console.log(response)
    const long = i18n.language == "en"?"ar":"en"
  return (
    <div style={{background:'#2196f3',width:'100%',height:'100vh',marginTop:'15px',paddingTop:'15px',display:'flex',justifyContent:'center',color:'#fff'}}>
       <div className="Card" dir={long=='en'?'rtl':"ltr"} style={{background:'#1e88e5',height:'300px',width:'400px',padding:'10px', borderRadius:'10px' }}>
            <div style={{display:'flex',alignItems:'end',width:'100%', color:'#fff', gap:'10px',marginBottom:'2px'}}   >
                <h2>{t(response.name)}</h2>
                <p>{response.yare + '/' + response.month + '/' + response.day}</p>
            </div>
               <hr/>
            <div style={{float:long=='en'?'right':"left"}}>
                <h1 className='FontTemp'>{response.temp}</h1>
                <p>{t(response.weather)}</p>
                <p>{t("min")} : <span>{response.tempMin}</span> | {t("max")}: <span>{response.tempMax}</span></p>
            </div>
            <div>
              <img src={response.iconUrl}  className='responsImg'></img>
            </div>
            <div>
             <Button style={{ float:"left",color:'#fff',textTransform:'capitalize'}} variant="text" onClick={()=>{i18n.changeLanguage(long)}} >{ t(long=='en'?"English":"Arabic")}</Button>
             </div>
       </div>
    </div>
   
  );
}