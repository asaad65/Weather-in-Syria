import logo from './logo.svg';
import './App.css';
import {createTheme,ThemeProvider } from '@mui/material'
import { Typography } from '@mui/material';
import WetherApp from '../src/WetherApp'
import './i18n';
import store from './store';
import { Provider } from 'react-redux';
const theme = createTheme({
  Typography : {
    fontFamily : ["Apm"]
  }
});
function App() {
  return (
    <div className="App">
    <ThemeProvider theme = {theme}>
      <Provider store={store}>
        <WetherApp/>
      </Provider>
    </ThemeProvider>
    </div>
  );
}



export default App;