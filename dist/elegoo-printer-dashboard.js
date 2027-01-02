/*
 * Elegoo Printer Dashboard v1.2.3
 * Lovelace dashboard strategy for Elegoo printers (Elegoo Printer integration).
 * UI language: German.
 * Requires: button-card, card-mod.
 * https://github.com/Freak128/Elegoo-Printer-Dashboard_CC2combo-tested
 */
const P3D_VERSION = "1.2.3";
const P3D_CONFIG = {
 "button_card_templates": {
  "p3d_vars": {
   "variables": {
    "P": "[[[ const H=hass; const sel=states['input_text.p3d_drucker']?.state||''; const sch=states['input_select.p3d_farbschema']?.state||''; const c=window.__p3d; if(c&&c.ents===H.entities&&c.devs===H.devices&&c.sel===sel&&c.sch===sch) return c.r; const ents=Object.values(H.entities||{}).filter(e=>e.platform==='elegoo_printer'&&e.device_id); const ids=[...new Set(ents.map(e=>e.device_id))]; const nm=d=>{const x=(H.devices||{})[d]||{};return x.name_by_user||x.name||d;}; const dev=ids.find(d=>d===sel||nm(d)===sel)||ids[0]||''; const own=ents.filter(e=>e.device_id===dev); const TK={'sensor.druckstatus': 'print_status', 'sensor.aktueller_status': 'current_status', 'sensor.druckfehler': 'print_error', 'sensor.fehlerstatusgrund': 'error_status_reason', 'sensor.bauplatte': 'build_plate', 'select.print_file': 'print_file', 'select.print_tray': 'print_tray', 'button.print_selected_file': 'print_selected_file', 'button.refresh_file_list': 'refresh_file_list'}; const KEYS=['binary_sensor.canvas_connected', 'binary_sensor.sdcp_status', 'binary_sensor.usb_disk_status', 'button.pause_print', 'button.print_selected_file', 'button.refresh_file_list', 'button.resume_print', 'button.stop_print', 'camera.chamber_camera', 'fan.auxiliary_fan', 'fan.enclosure_fan', 'fan.model_fan', 'image.cover_image', 'light.chamber_light', 'number.target_bed_temp', 'number.target_nozzle_temp', 'select.print_file', 'select.print_speed', 'select.print_tray', 'sensor.a1_attributes', 'sensor.a1_color', 'sensor.a1_name', 'sensor.a2_attributes', 'sensor.a2_color', 'sensor.a2_name', 'sensor.a3_attributes', 'sensor.a3_color', 'sensor.a3_name', 'sensor.a4_attributes', 'sensor.a4_color', 'sensor.a4_name', 'sensor.active_filament_color', 'sensor.active_tray_id', 'sensor.auxiliary_fan_speed', 'sensor.bauplatte', 'sensor.bed_temperature', 'sensor.box_temp', 'sensor.current_extrusion', 'sensor.current_layer', 'sensor.current_print_time', 'sensor.current_x', 'sensor.current_y', 'sensor.current_z', 'sensor.druckfehler', 'sensor.druckstatus', 'sensor.enclosure_fan_speed', 'sensor.end_time', 'sensor.file_name', 'sensor.ip_address', 'sensor.model_fan_speed', 'sensor.nozzle_temperature', 'sensor.percent_complete', 'sensor.print_speed', 'sensor.remaining_memory', 'sensor.remaining_print_time', 'sensor.total_filament_used', 'sensor.total_layers', 'sensor.total_print_time', 'sensor.z_offset']; const E={}; for(const k of KEYS){const i=k.indexOf('.'); const dom=k.slice(0,i), suf=k.slice(i+1); const tk=TK[k]; let f=tk?own.find(e=>e.entity_id.startsWith(dom+'.')&&e.translation_key===tk):null; if(!f) f=own.find(e=>e.entity_id.startsWith(dom+'.')&&e.entity_id.endsWith('_'+suf)); E[k]=f?f.entity_id:dom+'.p3d_nicht_gefunden';} const S={'Orange':['#ff6b1a','255,107,26','deep-orange'],'Blau':['#3d8bff','61,139,255','blue'],'Grün':['#2fcf73','47,207,115','green'],'Türkis':['#1ec8c8','30,200,200','cyan'],'Lila':['#a46bff','164,107,255','purple'],'Pink':['#ff4fa3','255,79,163','pink']}; const m=sch.match(/#[0-9a-f]{6}/i); const hx=m?m[0].toLowerCase():null; const kn=S[sch.replace(/\\s*#[0-9a-f]{6}/i,'').trim()]; const s=hx?[hx,[1,3,5].map(n=>parseInt(hx.substr(n,2),16)).join(','),kn?kn[2]:hx]:(kn||S['Orange']); const r={dev,ids,name:nm(dev),E,acc:s[0],rgb:s[1],tile:s[2]}; window.__p3d={ents:H.entities,devs:H.devices,sel,sch,r}; return r; ]]]"
   }
  },
  "p3d_base": {
   "hold_action": {
    "action": "none"
   },
   "show_icon": false,
   "show_label": false,
   "show_name": false,
   "show_state": false,
   "styles": {
    "card": [
     {
      "background-color": "#1d2026"
     },
     {
      "border": "1px solid #2e333c"
     },
     {
      "border-radius": "14px"
     },
     {
      "color": "#e6e3dd"
     },
     {
      "font-family": "'JetBrains Mono','Roboto Mono',ui-monospace,monospace"
     },
     {
      "padding": "14px"
     },
     {
      "box-shadow": "none"
     },
     {
      "overflow": "hidden"
     }
    ],
    "custom_fields": {
     "main": [
      {
       "width": "100%"
      },
      {
       "text-align": "left"
      }
     ]
    },
    "grid": [
     {
      "grid-template-areas": "'main'"
     },
     {
      "grid-template-columns": "1fr"
     }
    ]
   },
   "tap_action": {
    "action": "none"
   },
   "triggers_update": "all",
   "template": "p3d_vars"
  },
  "p3d_btn": {
   "show_icon": true,
   "show_name": true,
   "show_state": false,
   "styles": {
    "card": [
     {
      "background-color": "#1d2026"
     },
     {
      "border": "1px solid #2e333c"
     },
     {
      "border-radius": "14px"
     },
     {
      "height": "84px"
     },
     {
      "box-shadow": "none"
     },
     {
      "font-family": "'JetBrains Mono','Roboto Mono',ui-monospace,monospace"
     },
     {
      "opacity": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const st = states[variables.P.E['sensor.druckstatus']]?.state; const a = variables.active_states; return (!a || a.includes(st)) ? '1' : '0.4'; ]]]"
     }
    ],
    "icon": [
     {
      "width": "28px"
     },
     {
      "color": "[[[ const A=variables.P.acc, AR=variables.P.rgb; return variables.color || A ]]]"
     }
    ],
    "name": [
     {
      "font-size": "11px"
     },
     {
      "font-weight": "700"
     },
     {
      "letter-spacing": ".12em"
     },
     {
      "text-transform": "uppercase"
     },
     {
      "color": "#cfd3da"
     }
    ]
   },
   "triggers_update": "all",
   "template": "p3d_vars"
  },
  "p3d_head": {
   "custom_fields": {
    "main": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const s = states[variables.P.E[variables.status_entity]||'']; const ok = s ? s.state==='on' : null; const pill = ok===null ? '' : `<span style='margin-left:auto;font-size:10px;letter-spacing:.12em;padding:3px 8px;border-radius:99px;border:1px solid ${ok?'#4cd98b':'#ff4d4d'};color:${ok?'#4cd98b':'#ff4d4d'}'>${ok?(variables.on_text||'ONLINE'):(variables.off_text||'OFFLINE')}</span>`; return `<div style='display:flex;align-items:center;gap:10px'><ha-icon icon='${variables.icon}' style='--mdc-icon-size:22px;color:${A}'></ha-icon><div><div style='font-size:15px;font-weight:700;letter-spacing:.14em'>${variables.title==='{model}'?(hass.devices[variables.P.dev]?.model||'3D-DRUCKER').toUpperCase():variables.title}</div><div style='font-size:10px;color:#6c737e;letter-spacing:.08em'>; ${variables.gcode}</div></div>${pill}</div>`; ]]]"
   },
   "styles": {
    "card": [
     {
      "padding": "8px 14px"
     },
     {
      "background-color": "transparent"
     },
     {
      "border": "none"
     },
     {
      "border-bottom": "2px dashed #3a3f48"
     },
     {
      "border-radius": "0"
     }
    ]
   },
   "template": "p3d_base"
  },
  "p3d_spool": {
   "custom_fields": {
    "main": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const sl=variables.slot; const n=sl.toUpperCase(); const idx=parseInt(sl.slice(1)); const g=e=>states[e]?.state; const bad=v=>!v||['unknown','unavailable','','none','None','empty'].includes(v); const col=g(variables.P.E[`sensor.${sl}_color`]); const name=g(variables.P.E[`sensor.${sl}_name`]); const ae=states[variables.P.E[`sensor.${sl}_attributes`]]; const empty=!ae||bad(ae.state); const hex=(!bad(col)&&/^#[0-9a-f]{6}$/i.test(col))?col:'#3a3f48'; const r=parseInt(hex.substr(1,2),16),gg=parseInt(hex.substr(3,2),16),b=parseInt(hex.substr(5,2),16); const lum=(0.299*r+0.587*gg+0.114*b)/255; const pal=[['Schwarz',0,0,0],['Weiß',255,255,255],['Grau',137,137,137],['Hellgrau',200,200,200],['Dunkelgrau',70,70,70],['Rot',220,30,30],['Dunkelrot',130,10,20],['Orange',255,125,0],['Gelb',255,220,0],['Gold',212,160,23],['Beige',230,215,175],['Braun',120,75,35],['Bronze',205,127,50],['Olivgrün',110,120,30],['Grün',30,160,60],['Dunkelgrün',10,90,30],['Hellgrün',140,230,120],['Türkis',40,200,190],['Hellblau',135,200,240],['Blau',30,90,230],['Dunkelblau',15,30,100],['Lila',130,50,200],['Violett',90,30,130],['Pink',255,105,180],['Rosa',250,190,200],['Magenta',230,0,200]]; let cname='',bd=1e12; for(const p of pal){const d=2*(r-p[1])**2+4*(gg-p[2])**2+3*(b-p[3])**2; if(d<bd){bd=d;cname=p[0];}} const type=ae&&!bad(ae.state)?ae.state:''; const brand=ae?.attributes?.brand||''; const temp=ae?.attributes?.nozzle_temp_range||''; const at=g(variables.P.E['sensor.active_tray_id']); const active=!bad(at)&&(at===n||at===String(idx-1)); const sel=g(variables.P.E['select.print_tray'])===n; const border=active?'2px solid '+A:(sel?'2px dashed '+A:'1px solid transparent'); const glow=active?'box-shadow:0 0 18px rgba('+AR+',.35);':''; let svg; if(empty){ svg=`<svg viewBox='0 0 100 100' width='96' height='96'><circle cx='50' cy='50' r='44' fill='none' stroke='#3a3f48' stroke-width='3' stroke-dasharray='6 5'/><circle cx='50' cy='50' r='16' fill='#23272e' stroke='#3a3f48' stroke-width='2'/><circle cx='50' cy='50' r='6' fill='#121418'/></svg>`; } else { svg=`<svg viewBox='0 0 100 100' width='96' height='96'><circle cx='50' cy='50' r='47' fill='#2a2e35' stroke='#4a505a' stroke-width='2'/><circle cx='50' cy='50' r='40' fill='${hex}' stroke='rgba(255,255,255,.25)' stroke-width='1'/><circle cx='50' cy='50' r='36' fill='none' stroke='rgba(0,0,0,.18)' stroke-width='1'/><circle cx='50' cy='50' r='32' fill='none' stroke='rgba(0,0,0,.18)' stroke-width='1'/><circle cx='50' cy='50' r='28' fill='none' stroke='rgba(0,0,0,.18)' stroke-width='1'/><circle cx='50' cy='50' r='24' fill='none' stroke='rgba(255,255,255,.12)' stroke-width='1'/><ellipse cx='38' cy='30' rx='10' ry='5' fill='rgba(255,255,255,.18)' transform='rotate(-30 38 30)'/><circle cx='50' cy='50' r='18' fill='#23272e' stroke='#4a505a' stroke-width='2'/><circle cx='50' cy='50' r='7' fill='#121418'/><rect x='48' y='32' width='4' height='8' rx='1' fill='#4a505a'/><rect x='48' y='60' width='4' height='8' rx='1' fill='#4a505a'/></svg>`; } const badge=active?`<span style='font-size:9px;font-weight:700;letter-spacing:.12em;background:${A};color:#121418;padding:2px 6px;border-radius:4px'>AKTIV</span>`:(sel?`<span style='font-size:9px;font-weight:700;letter-spacing:.12em;border:1px solid ${A};color:${A};padding:1px 5px;border-radius:4px'>GEWÄHLT</span>`:''); const chip=empty?'':`<span style='display:inline-block;margin-top:6px;padding:2px 8px;border-radius:4px;font-size:10px;background:${hex};color:${lum>0.55?'#121418':'#f3f1ec'};border:1px solid rgba(255,255,255,.2)'>${cname}</span>`; return `<div style='border:${border};${glow}border-radius:12px;padding:8px;text-align:center'><div style='display:flex;justify-content:space-between;align-items:center;min-height:18px'><span style='font-size:13px;font-weight:700;letter-spacing:.1em;color:${A}'>${n}</span>${badge}</div><div style='margin:4px 0 2px'>${svg}</div><div style='font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>${empty?'LEER':name}</div><div style='font-size:10px;color:#8a919c;letter-spacing:.06em;min-height:13px'>${empty?'kein Filament':[type,brand].filter(x=>x).join(' · ')}</div><div style='font-size:10px;color:#6c737e;min-height:13px'>${empty?'&nbsp;':temp}</div>${chip}</div>`; ]]]"
   },
   "styles": {
    "card": [
     {
      "padding": "10px"
     },
     {
      "cursor": "pointer"
     }
    ]
   },
   "template": "p3d_base"
  },
  "p3d_temp": {
   "custom_fields": {
    "main": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const v=parseFloat(states[variables.P.E[variables.ent]]?.state); const t=variables.tgt?parseFloat(states[variables.P.E[variables.tgt]]?.state):NaN; const cur=isNaN(v)?'--':Math.round(v); const pct=isNaN(v)?0:Math.max(0,Math.min(100,v/variables.max*100)); const tp=isNaN(t)?null:Math.max(0,Math.min(100,t/variables.max*100)); const heat=!isNaN(t)&&t>0; const hot=!isNaN(v)&&v>=variables.warm; const c=hot?A:'#7fa7ff'; const tgtTxt=variables.tgt?(heat?`ZIEL ${Math.round(t)}°C`:'HEIZUNG AUS'):'PASSIV'; const marker=(tp!==null&&heat)?`<div style='position:absolute;left:calc(${tp}% - 1px);top:-3px;width:2px;height:14px;background:#e6e3dd'></div>`:''; return `<div><div style='display:flex;align-items:center;gap:8px;color:#8a919c;font-size:11px;letter-spacing:.12em;text-transform:uppercase'><ha-icon icon='${variables.icon}' style='--mdc-icon-size:18px;color:${c}'></ha-icon>${variables.label}${heat?`<span style='margin-left:auto;color:${A};font-size:10px'>HEIZT</span>`:''}</div><div style='display:flex;align-items:baseline;gap:6px;margin:6px 0 8px'><span style='font-size:34px;font-weight:700;color:${c}'>${cur}</span><span style='font-size:14px;color:#8a919c'>°C</span><span style='margin-left:auto;font-size:11px;color:#cfd3da'>${tgtTxt}</span></div><div style='position:relative;height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,#2a2f37 0 6px,#1d2026 6px 8px)'><div style='height:100%;width:${pct}%;border-radius:4px;background:repeating-linear-gradient(90deg,${c} 0 6px,transparent 6px 8px)'></div>${marker}</div><div style='display:flex;justify-content:space-between;font-size:9px;color:#5c636e;margin-top:3px'><span>0</span><span>${variables.max}°C</span></div></div>`; ]]]"
   },
   "template": "p3d_base"
  },
  "p3d_wrap": {
   "template": "p3d_vars",
   "show_name": false,
   "show_icon": false,
   "show_state": false,
   "show_label": false,
   "tap_action": {
    "action": "none"
   },
   "hold_action": {
    "action": "none"
   },
   "triggers_update": "all",
   "styles": {
    "card": [
     {
      "background": "none"
     },
     {
      "border": "none"
     },
     {
      "padding": "0"
     },
     {
      "box-shadow": "none"
     },
     {
      "overflow": "visible"
     }
    ],
    "grid": [
     {
      "grid-template-areas": "'c'"
     },
     {
      "grid-template-columns": "1fr"
     }
    ],
    "custom_fields": {
     "c": [
      {
       "width": "100%"
      }
     ]
    }
   }
  }
 },
 "views": [
  {
   "background": "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 5px) #121418",
   "path": "drucker",
   "sections": [
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M27 ; Druckstatus",
        "icon": "mdi:printer-3d",
        "status_entity": "binary_sensor.sdcp_status",
        "title": "{model}"
       }
      },
      {
       "custom_fields": {
        "main": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const g=e=>states[e]?.state; const bad=v=>!v||['unknown','unavailable','','none','None'].includes(v); const st=states[variables.P.E['sensor.druckstatus']]?.state||'unknown'; const map={idle:'Bereit',printing:'Druckt',paused:'Pausiert',pausing:'Pausiere',complete:'Fertig',stopped:'Abgebrochen',stopping:'Stoppe',preheating:'Heizt auf',preheating_completed:'Aufgeheizt',homing:'Referenzfahrt',homing_completed:'Referenziert',leveling:'Nivellierung',auto_leveling_completed:'Nivelliert',error:'Fehler',loading:'Lädt',resuming:'Setzt fort',file_checking:'Prüft Datei',auto_feeding:'Filament-Zufuhr',filament_unloading:'Entlädt Filament',filament_unload_abnormal:'Entladefehler',print_started:'Druck gestartet',resonance_testing:'Resonanztest',lifting:'Hebt an',dropping:'Senkt ab',recovery:'Wiederherstellung',printing_recovery:'Wiederherstellung',printers_checking:'Selbsttest'}; const colors={printing:A,print_started:A,paused:'#f5c542',pausing:'#f5c542',error:'#ff4d4d',filament_unload_abnormal:'#ff4d4d',complete:'#4cd98b',idle:'#7fa7ff',stopped:'#8a919c'}; const col=colors[st]||'#c38cff'; const lbl=map[st]||st; let pct=parseFloat(g(variables.P.E['sensor.percent_complete'])); if(isNaN(pct))pct=0; pct=Math.max(0,Math.min(100,pct)); const fc=g(variables.P.E['sensor.active_filament_color']); const pc=(!bad(fc)&&/^#[0-9a-f]{6}$/i.test(fc))?fc:A; const H=Math.round(70*pct/100); const top=108-H; const gy=top-16; const printing=['printing','print_started'].includes(st); const anim=printing?`<animateTransform attributeName='transform' type='translate' values='-18 0;18 0;-18 0' dur='2.4s' repeatCount='indefinite'/>`:''; const svg=`<svg viewBox='0 0 150 150' width='150' height='150'><defs><pattern id='ly' width='6' height='3' patternUnits='userSpaceOnUse'><rect width='6' height='2' fill='${pc}'/><rect y='2' width='6' height='1' fill='rgba(0,0,0,.35)'/></pattern></defs><rect x='8' y='6' width='134' height='138' rx='10' fill='#15171b' stroke='#3a3f48' stroke-width='3'/><rect x='18' y='16' width='114' height='104' rx='4' fill='#0e1013'/><rect x='18' y='16' width='114' height='104' rx='4' fill='none' stroke='rgba(255,255,255,.05)'/><rect x='50' y='${top}' width='50' height='${H}' fill='url(#ly)'/><rect x='26' y='108' width='98' height='5' rx='1' fill='#5a606b'/><rect x='26' y='113' width='98' height='2' fill='#3a3f48'/><rect x='20' y='${gy}' width='110' height='4' rx='2' fill='#4a505a'/><g>${anim}<rect x='65' y='${gy-6}' width='20' height='14' rx='2' fill='#2e333c' stroke='${col}' stroke-width='1.5'/><polygon points='71,${gy+8} 79,${gy+8} 75,${top}' fill='${col}'/></g><text x='75' y='136' text-anchor='middle' font-size='9' fill='#6c737e' font-family='monospace' letter-spacing='2'>CC2</text></svg>`; const f=g(variables.P.E['sensor.file_name']); const file=bad(f)?'keine Datei aktiv':f.replace(/\\.gcode$/i,'').replace(/^ECC2_0\\.4_/,''); const cl=g(variables.P.E['sensor.current_layer']), tl=g(variables.P.E['sensor.total_layers']); const layer=(bad(cl)?'0':cl)+' / '+(bad(tl)?'0':tl); const hm=m=>{m=Math.max(0,Math.round(m));return Math.floor(m/60)+'h '+String(m%60).padStart(2,'0')+'m';}; const rem=hm((parseFloat(g(variables.P.E['sensor.remaining_print_time']))||0)*60); const run=hm(parseFloat(g(variables.P.E['sensor.current_print_time']))||0); const es=g(variables.P.E['sensor.end_time']); let end='--:--'; if(!bad(es)){const d=new Date(es); if(!isNaN(d)) end=d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});} const err=g(variables.P.E['sensor.druckfehler']); const errTxt=(!bad(err)&&err!=='none')?`<div style='margin-top:8px;padding:6px 10px;border-radius:8px;background:rgba(255,77,77,.12);color:#ff4d4d;font-size:12px'>FEHLER: ${err}</div>`:''; const k=(a,b)=>`<div><div style='color:#6c737e;font-size:10px;letter-spacing:.12em;text-transform:uppercase'>${a}</div><div style='font-size:16px;font-weight:700'>${b}</div></div>`; return `<div style='display:flex;gap:18px;align-items:center;flex-wrap:wrap'><div style='flex:none'>${svg}</div><div style='flex:1;min-width:220px'><div style='display:flex;align-items:center;gap:10px;flex-wrap:wrap'><span style='display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:99px;border:1px solid ${col};color:${col};font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase'><span style='width:8px;height:8px;border-radius:50%;background:${col}'></span>${lbl}</span><span style='margin-left:auto;font-size:40px;font-weight:700;color:#e6e3dd'>${Math.round(pct)}<span style='font-size:18px;color:#8a919c'>%</span></span></div><div style='margin:6px 0 10px;font-size:13px;color:#cfd3da;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'>&gt; ${file}</div><div style='height:12px;border-radius:3px;background:repeating-linear-gradient(90deg,#2a2f37 0 4px,#1d2026 4px 5px);overflow:hidden'><div style='height:100%;width:${pct}%;background:repeating-linear-gradient(90deg,${A} 0 4px,rgba(0,0,0,.3) 4px 5px)'></div></div><div style='display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px'>${k('Schicht',layer)}${k('Laufzeit',run)}${k('Rest',rem)}${k('Fertig um',end)}</div>${errTxt}</div></div>`; ]]]"
       },
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_base",
       "type": "custom:button-card"
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "show_state": false,
          "show_name": false,
          "camera_view": "live",
          "fit_mode": "cover",
          "entity": "[[[ return variables.P.E['camera.chamber_camera'] ]]]",
          "type": "picture-entity",
          "show_entity_picture": false,
          "card_mod": {
           "style": "ha-card { border: 1px solid #2e333c !important; border-radius: 14px !important; overflow: hidden; box-shadow: none !important; background: #0e1013 !important; }"
          }
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      },
      {
       "custom_fields": {
        "main": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const g=e=>{const s=states[e]?.state; return (!s||['unknown','unavailable'].includes(s))?'--':s;}; const line=(c,a,cm)=>`<div style='display:flex;gap:10px;padding:3px 0;border-bottom:1px dotted #2e333c'><span style='color:${A};min-width:34px'>${c}</span><span style='flex:1'>${a}</span><span style='color:#6c737e'>; ${cm}</span></div>`; const usb=states[variables.P.E['binary_sensor.usb_disk_status']]?.state==='on'?'ja':'nein'; return `<div style='font-size:12px'><div style='font-size:11px;letter-spacing:.14em;color:#8a919c;margin-bottom:8px'>; POSITION & STATISTIK</div>${line('G0','X'+g(variables.P.E['sensor.current_x'])+' Y'+g(variables.P.E['sensor.current_y'])+' Z'+g(variables.P.E['sensor.current_z']),'Kopf mm')}${line('M851','Z'+g(variables.P.E['sensor.z_offset']),'Z-Offset')}${line('M220','S'+g(variables.P.E['sensor.print_speed']),'Speed %')}${line('M221','E'+g(variables.P.E['sensor.current_extrusion']),'Extrusion mm')}${line('M106','P0 S'+g(variables.P.E['sensor.model_fan_speed'])+' P1 S'+g(variables.P.E['sensor.auxiliary_fan_speed'])+' P2 S'+g(variables.P.E['sensor.enclosure_fan_speed']),'Lüfter %')}${line('M75',g(variables.P.E['sensor.total_print_time'])+' h','Druckzeit ges.')}${line('M78',g(variables.P.E['sensor.total_filament_used']),'Filament ges.')}${line('M27','Platte '+g(variables.P.E['sensor.bauplatte']).toUpperCase(),'Bauplatte')}${line('M20','USB '+usb+' / '+g(variables.P.E['sensor.remaining_memory']),'Speicher')}${line('M552',g(variables.P.E['sensor.ip_address']),'IP')}</div>`; ]]]"
       },
       "grid_options": {
        "columns": 12
       },
       "template": "p3d_base",
       "type": "custom:button-card"
      },
      {
       "grid_options": {
        "columns": 4,
        "rows": 2
       },
       "icon": "mdi:pause-circle-outline",
       "name": "Pause",
       "tap_action": {
        "action": "perform-action",
        "confirmation": {
         "text": "Druck pausieren?"
        },
        "perform_action": "button.press",
        "target": {
         "entity_id": "[[[ return variables.P.E['button.pause_print'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card",
       "variables": {
        "active_states": [
         "printing",
         "print_started"
        ],
        "color": "#f5c542"
       }
      },
      {
       "grid_options": {
        "columns": 4,
        "rows": 2
       },
       "icon": "mdi:play-circle-outline",
       "name": "Weiter",
       "tap_action": {
        "action": "perform-action",
        "confirmation": {
         "text": "Druck fortsetzen?"
        },
        "perform_action": "button.press",
        "target": {
         "entity_id": "[[[ return variables.P.E['button.resume_print'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card",
       "variables": {
        "active_states": [
         "paused"
        ],
        "color": "#4cd98b"
       }
      },
      {
       "grid_options": {
        "columns": 4,
        "rows": 2
       },
       "icon": "mdi:stop-circle-outline",
       "name": "Stopp",
       "tap_action": {
        "action": "perform-action",
        "confirmation": {
         "text": "Druck wirklich ABBRECHEN? Das lässt sich nicht rückgängig machen."
        },
        "perform_action": "button.press",
        "target": {
         "entity_id": "[[[ return variables.P.E['button.stop_print'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card",
       "variables": {
        "active_states": [
         "printing",
         "print_started",
         "paused",
         "pausing",
         "preheating",
         "homing",
         "leveling"
        ],
        "color": "#ff4d4d"
       }
      },
      {
       "grid_options": {
        "columns": 4,
        "rows": 2
       },
       "icon": "[[[ return states[variables.P.E['light.chamber_light']]?.state==='on' ? 'mdi:lightbulb-on' : 'mdi:lightbulb-outline' ]]]",
       "name": "Licht",
       "styles": {
        "icon": [
         {
          "color": "[[[ return states[variables.P.E['light.chamber_light']]?.state==='on' ? '#ffd166' : '#5c636e' ]]]"
         }
        ]
       },
       "tap_action": {
        "action": "perform-action",
        "perform_action": "light.toggle",
        "target": {
         "entity_id": "[[[ return variables.P.E['light.chamber_light'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card"
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['select.print_speed'] ]]]",
          "features": [
           {
            "type": "select-options"
           }
          ],
          "icon": "mdi:speedometer",
          "name": "Druckmodus",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 8,
        "rows": "auto"
       }
      }
     ],
     "column_span": 2,
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M104 / M140 / M141",
        "icon": "mdi:thermometer",
        "title": "TEMPERATUREN"
       }
      },
      {
       "grid_options": {
        "columns": 12
       },
       "template": "p3d_temp",
       "type": "custom:button-card",
       "variables": {
        "ent": "sensor.nozzle_temperature",
        "icon": "mdi:printer-3d-nozzle",
        "label": "Düse",
        "max": 320,
        "tgt": "number.target_nozzle_temp",
        "warm": 50
       }
      },
      {
       "grid_options": {
        "columns": 12
       },
       "template": "p3d_temp",
       "type": "custom:button-card",
       "variables": {
        "ent": "sensor.bed_temperature",
        "icon": "mdi:radiator",
        "label": "Druckbett",
        "max": 110,
        "tgt": "number.target_bed_temp",
        "warm": 40
       }
      },
      {
       "grid_options": {
        "columns": 12
       },
       "template": "p3d_temp",
       "type": "custom:button-card",
       "variables": {
        "ent": "sensor.box_temp",
        "icon": "mdi:home-thermometer-outline",
        "label": "Bauraum",
        "max": 60,
        "tgt": null,
        "warm": 35
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['number.target_nozzle_temp'] ]]]",
          "features": [
           {
            "style": "buttons",
            "type": "numeric-input"
           }
          ],
          "icon": "mdi:printer-3d-nozzle",
          "name": "Ziel Düse",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 6,
        "rows": "auto"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['number.target_bed_temp'] ]]]",
          "features": [
           {
            "style": "buttons",
            "type": "numeric-input"
           }
          ],
          "icon": "mdi:radiator",
          "name": "Ziel Bett",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 6,
        "rows": "auto"
       }
      }
     ],
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M24 / M25 / M524",
        "icon": "mdi:gamepad-variant-outline",
        "title": "STEUERUNG"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['fan.model_fan'] ]]]",
          "features": [
           {
            "type": "fan-speed"
           }
          ],
          "name": "Bauteillüfter",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['fan.auxiliary_fan'] ]]]",
          "features": [
           {
            "type": "fan-speed"
           }
          ],
          "name": "Zusatzlüfter",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['fan.enclosure_fan'] ]]]",
          "features": [
           {
            "type": "fan-speed"
           }
          ],
          "name": "Gehäuselüfter",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      }
     ],
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M600 ; Filamentbelegung, tippen = Slot für nächsten Druck wählen",
        "icon": "mdi:printer-3d-nozzle-heat-outline",
        "off_text": "GETRENNT",
        "on_text": "VERBUNDEN",
        "status_entity": "binary_sensor.canvas_connected",
        "title": "CANVAS"
       }
      },
      {
       "grid_options": {
        "columns": 6
       },
       "tap_action": {
        "action": "perform-action",
        "data": {
         "option": "A1"
        },
        "perform_action": "select.select_option",
        "target": {
         "entity_id": "[[[ return variables.P.E['select.print_tray'] ]]]"
        }
       },
       "template": "p3d_spool",
       "type": "custom:button-card",
       "variables": {
        "slot": "a1"
       }
      },
      {
       "grid_options": {
        "columns": 6
       },
       "tap_action": {
        "action": "perform-action",
        "data": {
         "option": "A2"
        },
        "perform_action": "select.select_option",
        "target": {
         "entity_id": "[[[ return variables.P.E['select.print_tray'] ]]]"
        }
       },
       "template": "p3d_spool",
       "type": "custom:button-card",
       "variables": {
        "slot": "a2"
       }
      },
      {
       "grid_options": {
        "columns": 6
       },
       "tap_action": {
        "action": "perform-action",
        "data": {
         "option": "A3"
        },
        "perform_action": "select.select_option",
        "target": {
         "entity_id": "[[[ return variables.P.E['select.print_tray'] ]]]"
        }
       },
       "template": "p3d_spool",
       "type": "custom:button-card",
       "variables": {
        "slot": "a3"
       }
      },
      {
       "grid_options": {
        "columns": 6
       },
       "tap_action": {
        "action": "perform-action",
        "data": {
         "option": "A4"
        },
        "perform_action": "select.select_option",
        "target": {
         "entity_id": "[[[ return variables.P.E['select.print_tray'] ]]]"
        }
       },
       "template": "p3d_spool",
       "type": "custom:button-card",
       "variables": {
        "slot": "a4"
       }
      }
     ],
     "column_span": 2,
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M23 / M24 ; Datei wählen und starten",
        "icon": "mdi:file-cad",
        "title": "DRUCKAUFTRAG"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['select.print_file'] ]]]",
          "features": [
           {
            "type": "select-options"
           }
          ],
          "icon": "mdi:file-document-outline",
          "name": "Datei",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "color": "[[[ return variables.P.tile ]]]",
          "entity": "[[[ return variables.P.E['select.print_tray'] ]]]",
          "features": [
           {
            "type": "select-options"
           }
          ],
          "icon": "mdi:palette",
          "name": "Canvas-Slot",
          "type": "tile"
         }
        }
       },
       "grid_options": {
        "columns": 12,
        "rows": "auto"
       }
      },
      {
       "grid_options": {
        "columns": 12,
        "rows": 2
       },
       "icon": "mdi:printer-3d",
       "name": "Druck starten",
       "tap_action": {
        "action": "perform-action",
        "confirmation": {
         "text": "[[[ const A=variables.P.acc, AR=variables.P.rgb; const f=states[variables.P.E['select.print_file']]?.state; const t=states[variables.P.E['select.print_tray']]?.state; return 'Druck starten?\\n\\nDatei: '+((!f||f==='unknown')?'KEINE GEWÄHLT':f)+'\\nSlot: '+t; ]]]"
        },
        "perform_action": "button.press",
        "target": {
         "entity_id": "[[[ return variables.P.E['button.print_selected_file'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card",
       "variables": {
        "active_states": [
         "idle",
         "complete",
         "stopped"
        ],
        "color": "#4cd98b"
       }
      },
      {
       "grid_options": {
        "columns": 12,
        "rows": 2
       },
       "icon": "mdi:refresh",
       "name": "Dateiliste neu laden",
       "tap_action": {
        "action": "perform-action",
        "perform_action": "button.press",
        "target": {
         "entity_id": "[[[ return variables.P.E['button.refresh_file_list'] ]]]"
        }
       },
       "template": "p3d_btn",
       "type": "custom:button-card",
       "variables": {
        "color": "#7fa7ff"
       }
      }
     ],
     "column_span": 2,
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "Coverbild der aktiven Datei",
        "icon": "mdi:image-outline",
        "title": "VORSCHAU"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { border: 1px solid #2e333c !important; border-radius: 14px !important; overflow: hidden; box-shadow: none !important; background: #0e1013 !important; }"
          },
          "entity": "[[[ return variables.P.E['image.cover_image'] ]]]",
          "show_name": false,
          "show_state": false,
          "type": "picture-entity"
         }
        }
       },
       "grid_options": {
        "columns": 9,
        "rows": "auto"
       }
      }
     ],
     "type": "grid"
    },
    {
     "cards": [
      {
       "grid_options": {
        "columns": "full"
       },
       "template": "p3d_head",
       "type": "custom:button-card",
       "variables": {
        "gcode": "M105 ; Temperaturen der letzten 6 Stunden",
        "icon": "mdi:chart-line",
        "title": "VERLAUF"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "custom_fields": {
        "c": {
         "card": {
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          },
          "entities": [
           {
            "color": "[[[ return variables.P.acc ]]]",
            "entity": "[[[ return variables.P.E['sensor.nozzle_temperature'] ]]]",
            "name": "Düse"
           },
           {
            "color": "#f5c542",
            "entity": "[[[ return variables.P.E['sensor.bed_temperature'] ]]]",
            "name": "Bett"
           },
           {
            "color": "#7fa7ff",
            "entity": "[[[ return variables.P.E['sensor.box_temp'] ]]]",
            "name": "Bauraum"
           }
          ],
          "hours_to_show": 6,
          "type": "history-graph"
         }
        }
       },
       "grid_options": {
        "columns": "full",
        "rows": "auto"
       }
      }
     ],
     "column_span": 3,
     "type": "grid"
    },
    {
     "type": "grid",
     "column_span": 3,
     "cards": [
      {
       "type": "custom:button-card",
       "template": "p3d_head",
       "grid_options": {
        "columns": "full"
       },
       "variables": {
        "title": "EINSTELLUNGEN",
        "gcode": "M500 ; Drucker und Farbschema",
        "icon": "mdi:cog-outline"
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_base",
       "grid_options": {
        "columns": 18
       },
       "styles": {
        "card": [
         {
          "cursor": "pointer"
         }
        ]
       },
       "custom_fields": {
        "main": "[[[ const P=variables.P; const A=P.acc; const has=!!states['input_text.p3d_drucker']; const rows=P.ids.map(d=>{const x=hass.devices[d]||{}; const on=d===P.dev; return `<div style='display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:8px;border:1px ${on?'solid':'dashed'} ${on?A:'#3a3f48'};margin-top:6px'><ha-icon icon='mdi:printer-3d' style='--mdc-icon-size:18px;color:${on?A:'#6c737e'}'></ha-icon><div style='flex:1;min-width:0'><div style='font-size:13px;font-weight:700'>${x.name_by_user||x.name||d}</div><div style='font-size:10px;color:#6c737e'>${[x.manufacturer,x.model,x.sw_version?'FW '+x.sw_version:''].filter(v=>v).join(' · ')}</div></div>${on?`<span style='font-size:9px;font-weight:700;letter-spacing:.12em;background:${A};color:#121418;padding:2px 6px;border-radius:4px'>AKTIV</span>`:''}</div>`;}).join(''); const hint=!P.ids.length?'Kein Drucker der Elegoo-Integration gefunden.':(!has?'Helfer input_text.p3d_drucker fehlt, es wird der erste gefundene Drucker verwendet.':(P.ids.length>1?'Tippen wechselt zum nächsten Drucker.':'Nur ein Drucker gefunden.')); return `<div><div style='display:flex;align-items:center;gap:8px;color:#8a919c;font-size:11px;letter-spacing:.12em;text-transform:uppercase'><ha-icon icon='mdi:printer-3d-nozzle' style='--mdc-icon-size:18px;color:${A}'></ha-icon>Drucker</div>${rows}<div style='font-size:10px;color:#6c737e;margin-top:8px'>${hint}</div></div>`; ]]]"
       },
       "tap_action": {
        "action": "perform-action",
        "perform_action": "input_text.set_value",
        "target": {
         "entity_id": "input_text.p3d_drucker"
        },
        "data": {
         "value": "[[[ const P=variables.P; const i=P.ids.indexOf(P.dev); const n=P.ids.length?P.ids[(i+1)%P.ids.length]:''; const x=hass.devices[n]||{}; return x.name_by_user||x.name||n; ]]]"
        }
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_wrap",
       "grid_options": {
        "columns": 18,
        "rows": "auto"
       },
       "custom_fields": {
        "c": {
         "card": {
          "type": "tile",
          "entity": "input_select.p3d_farbschema",
          "name": "Farbschema",
          "icon": "mdi:palette-swatch-outline",
          "color": "[[[ return variables.P.tile ]]]",
          "features": [
           {
            "type": "select-options"
           }
          ],
          "card_mod": {
           "style": "ha-card { background: #1d2026 !important; border: 1px solid #2e333c !important; border-radius: 14px !important; box-shadow: none !important; --primary-text-color: #e6e3dd; --secondary-text-color: #8a919c; --card-background-color: #1d2026; }"
          }
         }
        }
       }
      },
      {
       "type": "custom:button-card",
       "template": "p3d_btn",
       "name": "Helfer anlegen",
       "icon": "mdi:database-plus-outline",
       "grid_options": {
        "columns": "full",
        "rows": 2
       },
       "visibility": [
        {
         "condition": "or",
         "conditions": [
          {
           "condition": "state",
           "entity": "input_text.p3d_drucker",
           "state": [
            "unknown",
            "unavailable"
           ]
          },
          {
           "condition": "state",
           "entity": "input_select.p3d_farbschema",
           "state": [
            "unknown",
            "unavailable"
           ]
          }
         ]
        }
       ],
       "tap_action": {
        "action": "javascript",
        "javascript": "[[[ (async()=>{ const H=hass; const done=[]; try { if(!H.states['input_text.p3d_drucker']){ await H.callWS({type:'input_text/create',name:'P3D Drucker',icon:'mdi:printer-3d',min:0,max:100}); done.push('P3D Drucker'); } if(!H.states['input_select.p3d_farbschema']){ await H.callWS({type:'input_select/create',name:'P3D Farbschema',icon:'mdi:palette-swatch-outline',options:['Orange #ff6b1a', 'Blau #3d8bff', 'Grün #2fcf73', 'Türkis #1ec8c8', 'Lila #a46bff', 'Pink #ff4fa3', 'Weiß #ffffff', 'Violett #8a2be2']}); done.push('P3D Farbschema'); } alert(done.length?'Angelegt: '+done.join(', '):'Die Helfer sind bereits vorhanden.'); } catch(e) { alert('Die Helfer konnten nicht angelegt werden: '+((e&&e.message)||e)+'\\n\\nDafür sind Administratorrechte nötig.'); } })(); ]]]",
        "confirmation": {
         "text": "Die Helfer \"P3D Drucker\" und \"P3D Farbschema\" in Home Assistant anlegen?"
        }
       }
      }
     ]
    }
   ],
   "title": "3D-Drucker",
   "type": "sections",
   "max_columns": 3
  }
 ]
};

const p3dWarn = (title, text) => ({
  views: [{
    title: "3D-Drucker", path: "drucker", type: "sections", max_columns: 2,
    sections: [{ type: "grid", cards: [{ type: "markdown", content: `## ${title}\n\n${text}` }] }],
  }],
});

const p3dWaitFor = (tag, ms) => Promise.race([
  customElements.whenDefined(tag).then(() => true),
  new Promise((r) => setTimeout(() => r(!!customElements.get(tag)), ms)),
]);

class ElegooPrinterDashboardStrategy extends HTMLElement {
  static async generate(config, hass) {
    const missing = [];
    if (!(await p3dWaitFor("button-card", 5000))) missing.push("**button-card**");
    if (!(await p3dWaitFor("card-mod", 2000))) missing.push("**card-mod**");
    if (missing.length) {
      return p3dWarn("Fehlende Karten / Missing cards",
        `Bitte über den Marketplace installieren und die Seite neu laden: ${missing.join(", ")}\n\n` +
        `Please install via the Marketplace and reload the page: ${missing.join(", ")}`);
    }
    const ents = Object.values(hass.entities || {}).filter((e) => e.platform === "elegoo_printer" && e.device_id);
    if (!ents.length) {
      return p3dWarn("Kein Elegoo-Drucker gefunden / No Elegoo printer found",
        "Die Integration **Elegoo Printer** ist nicht eingerichtet oder hat keine Geräte.\n\n" +
        "The **Elegoo Printer** integration is not set up or has no devices.");
    }
    const c = JSON.parse(JSON.stringify(P3D_CONFIG));
    const dev = (hass.devices || {})[ents[0].device_id] || {};
    c.views[0].title = (config && config.title) || dev.model || "3D-Drucker";
    const extra = config && Array.isArray(config.views) ? config.views : [];
    for (const v of extra) {
      if (v && typeof v === "object" && !Array.isArray(v)) c.views.push(JSON.parse(JSON.stringify(v)));
    }
    return c;
  }
}

customElements.define("ll-strategy-dashboard-elegoo-printer-dashboard", ElegooPrinterDashboardStrategy);
console.info(`%c ELEGOO-PRINTER-DASHBOARD %c v${P3D_VERSION} `, "color:#121418;background:#ff6b1a;font-weight:700", "color:#ff6b1a;background:#121418");
