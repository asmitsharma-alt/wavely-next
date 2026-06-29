
(function(){
  if(window.wavelyDesktop||!window.__TAURI__)return;
  const invoke=(cmd,args={})=>{
    const core=window.__TAURI__.core||window.__TAURI__;
    return core.invoke(cmd,args);
  };
  window.wavelyDesktop={
    isElectron:true,
    windowControl(action){return invoke('window_control',{action});},
    isWindowMaximized(){return invoke('is_window_maximized');},
    startWindowDrag(){return invoke('start_window_drag');},
    moveWindowDrag(){return invoke('move_window_drag');},
    endWindowDrag(){return invoke('end_window_drag');},
    setGlassSettings(settings){return invoke('set_glass_settings',{settings});},
    fetchJson(url){return invoke('fetch_json',{url});}
  };
})();
