const {app,BrowserWindow,Menu,shell}=require('electron');
const path=require('path');
if(!app.requestSingleInstanceLock())app.quit();
function create(){
  const w=new BrowserWindow({width:1400,height:900,minWidth:1000,minHeight:640,title:'도레미파 (반편성 도우미)',icon:path.join(__dirname,'icon.ico'),backgroundColor:'#1e3b33',autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,spellcheck:false}});
  Menu.setApplicationMenu(null);
  w.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return{action:'deny'}});
  w.webContents.on('will-navigate',(e,url)=>{if(/^https?:/.test(url)){e.preventDefault();shell.openExternal(url)}});
  w.loadFile(path.join(__dirname,'index.html'));
  w.maximize();
}
app.on('second-instance',()=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}});
app.whenReady().then(create);
app.on('window-all-closed',()=>app.quit());
