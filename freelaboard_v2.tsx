import { useState, useEffect, useRef } from "react";

const C = {bg:"#050a10",card:"#0d1117",border:"#1f2937",green:"#00ff9d",blue:"#38bdf8",orange:"#fb923c",purple:"#a78bfa",red:"#ef4444",text:"#f0fdf4",muted:"#6b7280",dim:"#4b5563"};
const CATS = ["Carregador","Montador","Forrador","Adesivador"];
const ADM = {username:"admin",password:"admin123"};
const AVC = ["#00ff9d","#38bdf8","#fb923c","#a78bfa","#f472b6","#34d399"];
const fmt = n => "R$ " + Number(n||0).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});

const IS = {width:"100%",background:"#0a0e14",border:`1px solid #1f2937`,borderRadius:8,padding:"11px 14px",color:"#f0fdf4",fontSize:14,marginBottom:10,outline:"none",boxSizing:"border-box",fontFamily:"inherit"};
const TA = {...IS,resize:"vertical",minHeight:78};

function pbStyle(bg,full){
  return {background:bg||C.green,color:(bg===C.green||!bg||bg===C.orange)?"#050a10":C.text,border:"none",borderRadius:8,padding:"11px 22px",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Space Mono',monospace",width:full?"100%":"auto"};
}
function gbStyle(full){
  return {background:"transparent",color:C.muted,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 22px",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:"inherit",width:full?"100%":"auto"};
}

function Tag({v,color}){
  const col = color||C.green;
  return (
    <span style={{background:col+"22",color:col,border:`1px solid ${col}44`,borderRadius:4,padding:"2px 10px",fontSize:11,fontWeight:700,letterSpacing:1,textTransform:"uppercase"}}>{v}</span>
  );
}

function Av({u,size}){
  const sz = size||40;
  const l = (u && (u.name||u.username||"?")[0].toUpperCase()) || "?";
  const col = (u&&u.avatarColor)||C.green;
  if(u&&u.photo){
    return <img src={u.photo} alt="" style={{width:sz,height:sz,borderRadius:"50%",objectFit:"cover",border:`2px solid ${col}55`,flexShrink:0}}/>;
  }
  return (
    <div style={{width:sz,height:sz,borderRadius:"50%",background:col+"22",border:`2px solid ${col}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:sz*.4,fontWeight:700,color:col,fontFamily:"'Space Mono',monospace",flexShrink:0}}>{l}</div>
  );
}

function Stars({val,onSet}){
  const v = val||0;
  return (
    <div style={{display:"flex",gap:3}}>
      {[1,2,3,4,5].map(n => (
        <span key={n} onClick={onSet?()=>onSet(n):undefined} style={{fontSize:18,cursor:onSet?"pointer":"default",color:n<=v?"#fbbf24":"#374151"}}>{n<=v?"★":"☆"}</span>
      ))}
    </div>
  );
}

function ProfileModal({user,refs,onClose,canGiveRef,onGiveRef}){
  const [rating,setRating] = useState(5);
  const [comment,setComment] = useState("");
  const [sent,setSent] = useState(false);
  const ur = refs.filter(r=>r.to===user.username);
  const avg = ur.length ? (ur.reduce((a,r)=>a+r.rating,0)/ur.length).toFixed(1) : null;
  const doRef = () => {
    if(!comment.trim()) return;
    onGiveRef({rating,comment,date:new Date().toLocaleDateString("pt-BR")});
    setSent(true);
  };
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}} onClick={onClose}>
      <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:24,width:"100%",maxWidth:440,maxHeight:"90vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
        <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16}}>
          <Av u={user} size={64}/>
          <div style={{flex:1}}>
            <div style={{color:C.text,fontWeight:800,fontSize:18,fontFamily:"'Space Mono',monospace"}}>{user.name}</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>@{user.username} · {user.phone}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>
              {user.category && <Tag v={user.category} color={C.green}/>}
              {user.experience && <Tag v={user.experience+" exp"} color={C.orange}/>}
              {user.company && <Tag v={user.company} color={C.blue}/>}
            </div>
          </div>
          <button onClick={onClose} style={{...gbStyle(),padding:"4px 10px",fontSize:16}}>✕</button>
        </div>
        {avg && (
          <div style={{display:"flex",alignItems:"center",gap:10,background:"#0a0e14",borderRadius:8,padding:10,marginBottom:12}}>
            <Stars val={Math.round(+avg)}/><span style={{color:C.text,fontWeight:700,fontFamily:"'Space Mono',monospace"}}>{avg}</span>
            <span style={{color:C.muted,fontSize:12}}>({ur.length} ref{ur.length!==1?"s":""})</span>
          </div>
        )}
        {user.bio && <div style={{color:C.muted,fontSize:13,lineHeight:1.7,background:"#0a0e14",borderRadius:8,padding:12,marginBottom:12}}>{user.bio}</div>}
        {ur.length>0 && (
          <>
            <div style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,marginBottom:8}}>REFERÊNCIAS</div>
            {ur.map((r,i) => (
              <div key={i} style={{background:"#0a0e14",borderRadius:8,padding:12,marginBottom:8}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}><Stars val={r.rating}/><span style={{color:C.dim,fontSize:11}}>{r.date}</span></div>
                <div style={{color:C.text,fontSize:13,lineHeight:1.6}}>{r.comment}</div>
                <div style={{color:C.muted,fontSize:11,marginTop:4}}>— {r.fromName}</div>
              </div>
            ))}
          </>
        )}
        {canGiveRef && !sent && (
          <div style={{marginTop:16,borderTop:`1px solid ${C.border}`,paddingTop:16}}>
            <div style={{fontSize:11,color:C.green,letterSpacing:1,fontWeight:600,marginBottom:10}}>DAR REFERÊNCIA</div>
            <div style={{marginBottom:10}}><Stars val={rating} onSet={setRating}/></div>
            <textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Como foi trabalhar com este freela?" style={TA}/>
            <button onClick={doRef} style={pbStyle(C.green,true)}>Enviar referência</button>
          </div>
        )}
        {sent && <div style={{color:C.green,textAlign:"center",fontWeight:700,marginTop:12}}>✓ Referência enviada!</div>}
      </div>
    </div>
  );
}

function AuthScreen({users,setUsers,onLogin}){
  const [tab,setTab] = useState("login");
  const [role,setRole] = useState("freela");
  const [lU,setLU] = useState(""); const [lP,setLP] = useState(""); const [lE,setLE] = useState("");
  const [rName,setRN] = useState(""); const [rUser,setRU] = useState(""); const [rPhone,setRP] = useState("");
  const [rPass,setRPa] = useState(""); const [rP2,setRP2] = useState("");
  const [rCat,setRC] = useState(CATS[0]); const [rExp,setRE] = useState(""); const [rBio,setRB] = useState(""); const [rComp,setRCo] = useState("");
  const [rPhoto,setRPh] = useState(null); const [rErr,setRErr] = useState(""); const [rOk,setROk] = useState(false);
  const [taps,setTaps] = useState(0); const [showAdm,setShowAdm] = useState(false);
  const [aPass,setAP] = useState(""); const [aErr,setAE] = useState("");
  const fRef = useRef();

  const doLogin = () => {
    setLE("");
    const u = users.find(u => u.username===lU && u.password===lP);
    if(u) { onLogin(u); return; }
    setLE("Usuário ou senha incorretos.");
  };
  const doAdm = () => {
    if(lU===ADM.username && aPass===ADM.password){ onLogin({username:"admin",name:"Admin",role:"admin",avatarColor:C.blue}); return; }
    setAE("Credenciais inválidas.");
  };
  const doReg = () => {
    setRErr("");
    if(!rName||!rUser||!rPhone||!rPass) return setRErr("Preencha todos os campos obrigatórios.");
    if(rPass!==rP2) return setRErr("Senhas não coincidem.");
    if(users.find(u=>u.username===rUser)) return setRErr("Usuário já cadastrado.");
    const col = AVC[users.length % AVC.length];
    const u = {username:rUser,name:rName,phone:rPhone,password:rPass,role,avatarColor:col,earnings:0,invested:0,photo:rPhoto||null,
      ...(role==="freela" ? {category:rCat,experience:rExp,bio:rBio} : {company:rComp})};
    setUsers(p => [...p,u]);
    setROk(true);
    setTimeout(() => { setROk(false); setTab("login"); setLU(rUser); setLP(""); }, 1600);
  };
  const onPh = e => {
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader(); r.onload = ev => setRPh(ev.target.result); r.readAsDataURL(f);
  };
  const logoTap = () => { const n = taps+1; setTaps(n); if(n>=7){ setShowAdm(true); setTaps(0); } };

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:16}}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"/>
      <div style={{width:"100%",maxWidth:390}}>
        <div style={{textAlign:"center",marginBottom:32,userSelect:"none",cursor:"default"}} onClick={logoTap}>
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:28,fontWeight:700,color:C.green}}>freela<span style={{color:C.text}}>board</span></div>
          <div style={{fontSize:10,color:C.dim,letterSpacing:2,marginTop:4}}>SERVIÇOS & TALENTOS</div>
        </div>
        {showAdm && (
          <div style={{background:C.card,border:`1px solid ${C.blue}33`,borderRadius:12,padding:16,marginBottom:16}}>
            <div style={{color:C.blue,fontFamily:"'Space Mono',monospace",fontSize:12,marginBottom:12}}>🔐 ACESSO ADMIN</div>
            <input value={lU} onChange={e=>setLU(e.target.value)} placeholder="admin" style={IS}/>
            <input type="password" value={aPass} onChange={e=>{setAP(e.target.value);setAE("");}} placeholder="senha" style={IS}/>
            {aErr && <div style={{color:C.red,fontSize:12,marginBottom:8}}>{aErr}</div>}
            <div style={{display:"flex",gap:8}}>
              <button onClick={doAdm} style={{...pbStyle(C.green,false),flex:1}}>Entrar</button>
              <button onClick={()=>{setShowAdm(false);setAP("");}} style={{...gbStyle(false),flex:1}}>Cancelar</button>
            </div>
          </div>
        )}
        <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:24}}>
          <div style={{display:"flex",gap:4,marginBottom:24,background:"#0a0e14",borderRadius:10,padding:4}}>
            {[["login","Entrar"],["register","Criar conta"]].map(([t,l]) => (
              <button key={t} onClick={()=>{setTab(t);setLE("");setRErr("");}} style={{flex:1,padding:"8px 0",borderRadius:7,border:"none",cursor:"pointer",fontWeight:700,fontSize:13,fontFamily:"inherit",background:tab===t?C.green:"transparent",color:tab===t?"#050a10":C.muted}}>{l}</button>
            ))}
          </div>

          {tab==="login" && (
            <div>
              <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>USUÁRIO</label>
              <input value={lU} onChange={e=>{setLU(e.target.value);setLE("");}} placeholder="seu usuário" style={IS} autoCapitalize="none"/>
              <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>SENHA</label>
              <input type="password" value={lP} onChange={e=>{setLP(e.target.value);setLE("");}} placeholder="••••••••" style={IS} onKeyDown={e=>e.key==="Enter"&&doLogin()}/>
              {lE && <div style={{color:C.red,fontSize:12,marginBottom:8,background:"#ef444411",padding:"6px 10px",borderRadius:6}}>{lE}</div>}
              <button onClick={doLogin} style={{...pbStyle(C.green,true),marginTop:4}}>Entrar</button>
              <div style={{textAlign:"center",marginTop:16,fontSize:13,color:C.dim}}>Não tem conta? <span onClick={()=>setTab("register")} style={{color:C.green,cursor:"pointer",fontWeight:700}}>Cadastre-se</span></div>
            </div>
          )}

          {tab==="register" && (
            rOk ? (
              <div style={{textAlign:"center",padding:"24px 0"}}>
                <div style={{fontSize:32,marginBottom:8}}>✅</div>
                <div style={{color:C.green,fontWeight:700,fontFamily:"'Space Mono',monospace"}}>Cadastro realizado!</div>
                <div style={{color:C.dim,fontSize:13,marginTop:4}}>Redirecionando...</div>
              </div>
            ) : (
              <div>
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:8}}>TIPO DE CONTA</label>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
                  {[["freela","🛠️ Freela"],["contratante","🏢 Contratante"]].map(([r,l]) => (
                    <button key={r} onClick={()=>setRole(r)} style={{padding:"12px 0",borderRadius:8,border:`1px solid ${role===r?C.green:C.border}`,background:role===r?C.green+"15":"transparent",color:role===r?C.green:C.muted,fontSize:13,fontWeight:700,cursor:"pointer"}}>{l}</button>
                  ))}
                </div>
                <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
                  <div onClick={()=>fRef.current&&fRef.current.click()} style={{width:50,height:50,borderRadius:"50%",background:"#0a0e14",border:`2px dashed ${C.dim}`,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden",flexShrink:0}}>
                    {rPhoto ? <img src={rPhoto} style={{width:"100%",height:"100%",objectFit:"cover"}}/> : <span style={{fontSize:22}}>📷</span>}
                  </div>
                  <div style={{fontSize:12,color:C.dim}}>Foto de perfil<br/><span style={{color:C.green,cursor:"pointer"}} onClick={()=>fRef.current&&fRef.current.click()}>Escolher</span></div>
                  <input ref={fRef} type="file" accept="image/*" style={{display:"none"}} onChange={onPh}/>
                </div>
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>NOME COMPLETO *</label>
                <input value={rName} onChange={e=>setRN(e.target.value)} placeholder="Seu nome" style={IS}/>
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>USUÁRIO *</label>
                <input value={rUser} onChange={e=>setRU(e.target.value.toLowerCase())} placeholder="escolha um usuário" style={IS} autoCapitalize="none"/>
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>TELEFONE *</label>
                <input value={rPhone} onChange={e=>setRP(e.target.value)} placeholder="(21) 99999-9999" style={IS}/>
                {role==="freela" && (
                  <>
                    <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>ESPECIALIDADE *</label>
                    <select value={rCat} onChange={e=>setRC(e.target.value)} style={IS}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
                    <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>TEMPO DE EXPERIÊNCIA</label>
                    <input value={rExp} onChange={e=>setRE(e.target.value)} placeholder="ex: 3 anos" style={IS}/>
                    <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>BIO / APRESENTAÇÃO</label>
                    <textarea value={rBio} onChange={e=>setRB(e.target.value)} placeholder="Conte sobre você..." style={TA}/>
                  </>
                )}
                {role==="contratante" && (
                  <>
                    <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>EMPRESA / PROJETO</label>
                    <input value={rComp} onChange={e=>setRCo(e.target.value)} placeholder="Nome da empresa" style={IS}/>
                  </>
                )}
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>SENHA *</label>
                <input type="password" value={rPass} onChange={e=>setRPa(e.target.value)} placeholder="••••••••" style={IS}/>
                <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>CONFIRMAR SENHA *</label>
                <input type="password" value={rP2} onChange={e=>{setRP2(e.target.value);setRErr("");}} placeholder="repita" style={IS} onKeyDown={e=>e.key==="Enter"&&doReg()}/>
                {rErr && <div style={{color:C.red,fontSize:12,marginBottom:8,background:"#ef444411",padding:"6px 10px",borderRadius:6}}>{rErr}</div>}
                <button onClick={doReg} style={{...pbStyle(C.green,true),marginTop:4}}>Criar conta</button>
                <div style={{textAlign:"center",marginTop:16,fontSize:13,color:C.dim}}>Já tem conta? <span onClick={()=>setTab("login")} style={{color:C.green,cursor:"pointer",fontWeight:700}}>Entrar</span></div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

function FreelJobCard({job,user,onApply,already,users,onViewProfile}){
  const [open,setOpen] = useState(false);
  const [msg,setMsg] = useState("");
  const [done,setDone] = useState(false);
  const ct = users.find(u=>u.username===job.contractorUsername);
  const doApply = () => { onApply(job.id,{username:user.username,name:user.name,phone:user.phone,msg,category:user.category}); setDone(true); setOpen(false); };
  return (
    <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:16,marginBottom:12,transition:"border-color .15s"}}
      onMouseEnter={e=>e.currentTarget.style.borderColor=C.green+"55"}
      onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
      <div style={{display:"flex",justifyContent:"space-between",gap:8,marginBottom:6}}>
        <div style={{fontFamily:"'Space Mono',monospace",fontSize:15,fontWeight:700,color:C.text}}>{job.title}</div>
        <div style={{fontSize:11,color:C.dim,whiteSpace:"nowrap"}}>{job.date}</div>
      </div>
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:10}}>
        <Tag v={job.category}/>
        {job.budget && <Tag v={fmt(job.budget)} color={C.blue}/>}
        {job.deadline && <Tag v={"Prazo: "+job.deadline} color={C.orange}/>}
      </div>
      {ct && (
        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10,cursor:"pointer"}} onClick={()=>onViewProfile(ct)}>
          <Av u={ct} size={22}/><span style={{fontSize:12,color:C.muted}}>{ct.company||ct.name}</span>
        </div>
      )}
      <div style={{color:"#9ca3af",fontSize:13,lineHeight:1.7,marginBottom:14}}>{job.description}</div>
      {(done||already) ? (
        <div style={{color:C.green,fontSize:13,fontWeight:600}}>✓ Candidatura enviada</div>
      ) : open ? (
        <div style={{background:"#111827",borderRadius:8,padding:16}}>
          <div style={{color:C.text,fontSize:13,marginBottom:8,fontWeight:600}}>Mensagem (opcional)</div>
          <textarea placeholder="Por que você é ideal?" value={msg} onChange={e=>setMsg(e.target.value)} style={{...TA,marginBottom:10}}/>
          <div style={{display:"flex",gap:8}}>
            <button onClick={doApply} style={{...pbStyle(C.green,false),flex:1}}>Confirmar</button>
            <button onClick={()=>setOpen(false)} style={{...gbStyle(false),flex:1}}>Cancelar</button>
          </div>
        </div>
      ) : (
        <button onClick={()=>setOpen(true)} style={pbStyle(C.green,false)}>Candidatar-se</button>
      )}
    </div>
  );
}

function NavBtn({label,active,color,onClick}){
  const col = color||C.green;
  return (
    <button onClick={onClick} style={{padding:"12px 16px",border:"none",background:"transparent",color:active?col:C.muted,fontWeight:active?700:600,fontSize:13,cursor:"pointer",fontFamily:"inherit",borderBottom:`2px solid ${active?col:"transparent"}`}}>{label}</button>
  );
}

function FreelaDash({user,updateUser,users,jobs,applications,refs,onApply,onLogout,setRefs}){
  const [tab,setTab] = useState("jobs");
  const [search,setSrc] = useState("");
  const [fCat,setFC] = useState("Todos");
  const [viewProfile,setVP] = useState(null);
  const [editMode,setEM] = useState(false);
  const [bio,setBio] = useState(user.bio||"");
  const [exp,setExp] = useState(user.experience||"");
  const fRef = useRef();

  const myApps = Object.entries(applications)
    .filter(([,a])=>a.some(x=>x.username===user.username))
    .map(([jid])=>jobs.find(j=>String(j.id)===String(jid)))
    .filter(Boolean);
  const openJobs = jobs.filter(j=>j.status==="open"&&(j.title.toLowerCase().includes(search.toLowerCase())||j.description.toLowerCase().includes(search.toLowerCase()))&&(fCat==="Todos"||j.category===fCat));
  const myRefs = refs.filter(r=>r.to===user.username);
  const avg = myRefs.length ? (myRefs.reduce((a,r)=>a+r.rating,0)/myRefs.length).toFixed(1) : null;

  const onPh = e => {
    const f = e.target.files[0]; if(!f) return;
    const r = new FileReader(); r.onload = ev => updateUser({...user,photo:ev.target.result}); r.readAsDataURL(f);
  };
  const saveP = () => { updateUser({...user,bio,experience:exp}); setEM(false); };

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'DM Sans','Segoe UI',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"/>
      {viewProfile && <ProfileModal user={viewProfile} refs={refs} onClose={()=>setVP(null)} canGiveRef={false} onGiveRef={()=>{}}/>}
      <div style={{borderBottom:`1px solid ${C.border}`,padding:"14px 0",position:"sticky",top:0,background:C.bg+"f0",backdropFilter:"blur(10px)",zIndex:10}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
          <div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:16,fontWeight:700,color:C.green}}>freela<span style={{color:C.text}}>board</span></div>
            <div style={{fontSize:10,color:C.dim}}>👤 {user.name}</div>
          </div>
          <div style={{textAlign:"center",flex:1}}>
            <div style={{fontSize:9,color:C.muted,letterSpacing:1}}>GANHOS TOTAIS</div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:20,fontWeight:700,color:C.green,lineHeight:1.2}}>{fmt(user.earnings)}</div>
          </div>
          <button onClick={onLogout} style={{...gbStyle(false),padding:"6px 14px",fontSize:12}}>Sair</button>
        </div>
      </div>
      <div style={{borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex"}}>
          <NavBtn label="Serviços" active={tab==="jobs"} color={C.green} onClick={()=>setTab("jobs")}/>
          <NavBtn label="Candidaturas" active={tab==="apps"} color={C.green} onClick={()=>setTab("apps")}/>
          <NavBtn label="Meu Perfil" active={tab==="profile"} color={C.green} onClick={()=>setTab("profile")}/>
        </div>
      </div>
      <div style={{maxWidth:640,margin:"0 auto",padding:"24px 18px"}}>

        {tab==="jobs" && (
          <div>
            <div style={{marginBottom:20}}>
              <div style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Space Mono',monospace",marginBottom:4}}>Serviços disponíveis</div>
              <div style={{color:C.muted,fontSize:13}}>Encontre oportunidades na sua área</div>
            </div>
            <div style={{display:"flex",gap:10,marginBottom:18,flexWrap:"wrap"}}>
              <input placeholder="Buscar..." value={search} onChange={e=>setSrc(e.target.value)} style={{...IS,marginBottom:0,flex:1,minWidth:140}}/>
              <select value={fCat} onChange={e=>setFC(e.target.value)} style={{...IS,marginBottom:0,width:"auto"}}>
                <option>Todos</option>
                {CATS.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            {openJobs.length===0 ? (
              <div style={{textAlign:"center",padding:"50px 20px",color:C.dim,border:`1px solid ${C.border}`,borderRadius:12}}>
                <div style={{fontSize:28,marginBottom:10}}>📋</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:13}}>{jobs.filter(j=>j.status==="open").length===0?"Nenhum serviço disponível ainda.":"Nenhum resultado."}</div>
              </div>
            ) : (
              openJobs.map(j => (
                <FreelJobCard key={j.id} job={j} user={user} onApply={onApply} already={(applications[j.id]||[]).some(a=>a.username===user.username)} users={users} onViewProfile={setVP}/>
              ))
            )}
          </div>
        )}

        {tab==="apps" && (
          <div>
            <div style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Space Mono',monospace",marginBottom:20}}>Minhas candidaturas</div>
            {myApps.length===0 ? (
              <div style={{textAlign:"center",padding:"50px 20px",color:C.dim,border:`1px solid ${C.border}`,borderRadius:12}}>
                <div style={{fontSize:28,marginBottom:10}}>📬</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:13}}>Nenhuma candidatura ainda.</div>
              </div>
            ) : (
              myApps.map(job => {
                const ma = (applications[job.id]||[]).find(a=>a.username===user.username);
                const isA = job.assignedFreela===user.username;
                const sc = job.status==="completed"&&isA ? C.green : job.status==="in_progress"&&isA ? C.blue : C.muted;
                const sl = job.status==="completed"&&isA ? "✓ Completo" : job.status==="in_progress"&&isA ? "🔧 Em andamento" : job.status==="completed" ? "Encerrado" : "⏳ Aguardando";
                return (
                  <div key={job.id} style={{background:C.card,border:`1px solid ${job.status==="completed"&&isA?C.green+"44":C.border}`,borderRadius:12,padding:16,marginBottom:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",gap:8,marginBottom:8}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:C.text}}>{job.title}</div>
                      <Tag v={sl} color={sc}/>
                    </div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:8}}>
                      <Tag v={job.category}/>
                      {job.budget && <Tag v={fmt(job.budget)} color={C.blue}/>}
                    </div>
                    {ma && ma.msg && <div style={{color:C.muted,fontSize:13,fontStyle:"italic",marginBottom:6}}>"{ma.msg}"</div>}
                    {job.status==="completed"&&isA && <div style={{color:C.green,fontSize:14,fontWeight:800,marginTop:8,fontFamily:"'Space Mono',monospace"}}>💰 +{fmt(job.budget)} adicionado aos seus ganhos!</div>}
                  </div>
                );
              })
            )}
          </div>
        )}

        {tab==="profile" && (
          <div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:24,marginBottom:16}}>
              <div style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{position:"relative",cursor:"pointer"}} onClick={()=>fRef.current&&fRef.current.click()}>
                  <Av u={user} size={72}/>
                  <div style={{position:"absolute",bottom:-2,right:-2,background:C.green,borderRadius:"50%",width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>📷</div>
                  <input ref={fRef} type="file" accept="image/*" style={{display:"none"}} onChange={onPh}/>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:18,fontWeight:700,color:C.text}}>{user.name}</div>
                  <div style={{color:C.muted,fontSize:12,marginTop:2}}>@{user.username} · {user.phone}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:8}}>
                    <Tag v={user.category} color={C.green}/>
                    <Tag v="freela" color={C.purple}/>
                  </div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:16}}>
                {[[" GANHOS",fmt(user.earnings),C.green],["AVALIAÇÃO",avg?"⭐ "+avg:"—",C.orange],["REFS",myRefs.length+"",C.blue]].map(([l,v,col]) => (
                  <div key={l} style={{background:"#0a0e14",borderRadius:8,padding:12,textAlign:"center"}}>
                    <div style={{fontSize:9,color:C.dim,letterSpacing:1,fontWeight:600,marginBottom:4}}>{l}</div>
                    <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:col}}>{v}</div>
                  </div>
                ))}
              </div>
              {editMode ? (
                <div>
                  <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>BIO</label>
                  <textarea value={bio} onChange={e=>setBio(e.target.value)} style={TA}/>
                  <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>EXPERIÊNCIA</label>
                  <input value={exp} onChange={e=>setExp(e.target.value)} style={IS}/>
                  <div style={{display:"flex",gap:8}}>
                    <button onClick={saveP} style={{...pbStyle(C.green,false),flex:1}}>Salvar</button>
                    <button onClick={()=>setEM(false)} style={{...gbStyle(false),flex:1}}>Cancelar</button>
                  </div>
                </div>
              ) : (
                <div>
                  {exp && <div style={{color:C.muted,fontSize:13,marginBottom:8}}>⏱️ {exp} de experiência</div>}
                  {bio && <div style={{color:C.text,fontSize:13,lineHeight:1.7,background:"#0a0e14",borderRadius:8,padding:12,marginBottom:12}}>{bio}</div>}
                  <button onClick={()=>setEM(true)} style={gbStyle(true)}>✏️ Editar perfil</button>
                </div>
              )}
            </div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:12,color:C.green,marginBottom:12}}>REFERÊNCIAS ({myRefs.length})</div>
            {myRefs.length===0 ? (
              <div style={{color:C.dim,fontSize:13,textAlign:"center",padding:20,border:`1px solid ${C.border}`,borderRadius:12}}>Nenhuma referência ainda. Complete serviços para receber avaliações!</div>
            ) : (
              myRefs.map((r,i) => (
                <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:10}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}><Stars val={r.rating}/><span style={{color:C.dim,fontSize:11}}>{r.date}</span></div>
                  <div style={{color:C.text,fontSize:13,lineHeight:1.6}}>{r.comment}</div>
                  <div style={{color:C.muted,fontSize:11,marginTop:6}}>— {r.fromName}</div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ContratanteDash({user,updateUser,users,setUsers,jobs,setJobs,applications,refs,setRefs,onLogout}){
  const [tab,setTab] = useState("post");
  const [title,setT] = useState(""); const [desc,setD] = useState(""); const [cat,setCat] = useState(CATS[0]); const [budget,setBu] = useState(""); const [deadline,setDl] = useState("");
  const [viewProfile,setVP] = useState(null);

  const myJobs = jobs.filter(j=>j.contractorUsername===user.username);
  const totInv = myJobs.filter(j=>j.status==="completed").reduce((a,j)=>a+(+j.budget||0),0);
  const totPend = myJobs.filter(j=>j.status==="in_progress").reduce((a,j)=>a+(+j.budget||0),0);

  const postJob = () => {
    if(!title||!desc||!budget) return;
    setJobs(p => [...p,{id:Date.now(),title,description:desc,category:cat,budget:+budget,deadline,date:new Date().toLocaleDateString("pt-BR"),contractorUsername:user.username,status:"open",assignedFreela:null}]);
    setT(""); setD(""); setBu(""); setDl("");
  };
  const assignF = (jid,un) => setJobs(p=>p.map(j=>j.id===jid?{...j,status:"in_progress",assignedFreela:un}:j));
  const completeJob = job => {
    setJobs(p=>p.map(j=>j.id===job.id?{...j,status:"completed"}:j));
    setUsers(p=>p.map(u=>u.username===job.assignedFreela?{...u,earnings:(u.earnings||0)+(+job.budget||0)}:u));
    updateUser({...user,invested:(user.invested||0)+(+job.budget||0)});
  };
  const giveRef = (un,jid,rd) => { setRefs(p=>[...p,{...rd,from:user.username,fromName:user.name,to:un,jobId:jid}]); setVP(null); };

  const viewedJob = viewProfile ? myJobs.find(j=>j.assignedFreela===viewProfile.username&&j.status==="completed") : null;
  const alrRefd = viewedJob ? refs.some(r=>r.from===user.username&&r.jobId===viewedJob.id) : true;

  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'DM Sans','Segoe UI',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"/>
      {viewProfile && (
        <ProfileModal
          user={viewProfile} refs={refs} onClose={()=>setVP(null)}
          canGiveRef={!alrRefd}
          onGiveRef={rd => { if(viewedJob) giveRef(viewProfile.username,viewedJob.id,rd); }}
        />
      )}
      <div style={{borderBottom:`1px solid ${C.border}`,padding:"14px 0",position:"sticky",top:0,background:C.bg+"f0",backdropFilter:"blur(10px)",zIndex:10}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
          <div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:16,fontWeight:700,color:C.blue}}>freela<span style={{color:C.text}}>board</span></div>
            <div style={{fontSize:10,color:C.dim}}>🏢 {user.company||user.name}</div>
          </div>
          <div style={{textAlign:"center",flex:1}}>
            <div style={{fontSize:9,color:C.muted,letterSpacing:1}}>TOTAL INVESTIDO</div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:20,fontWeight:700,color:C.blue,lineHeight:1.2}}>{fmt(totInv)}</div>
          </div>
          <button onClick={onLogout} style={{...gbStyle(false),padding:"6px 14px",fontSize:12}}>Sair</button>
        </div>
      </div>
      <div style={{borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex"}}>
          <NavBtn label="Publicar" active={tab==="post"} color={C.blue} onClick={()=>setTab("post")}/>
          <NavBtn label="Meus Serviços" active={tab==="jobs"} color={C.blue} onClick={()=>setTab("jobs")}/>
          <NavBtn label="Investimento" active={tab==="stats"} color={C.blue} onClick={()=>setTab("stats")}/>
        </div>
      </div>
      <div style={{maxWidth:640,margin:"0 auto",padding:"24px 18px"}}>

        {tab==="post" && (
          <div>
            <div style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Space Mono',monospace",marginBottom:4}}>Publicar serviço</div>
            <div style={{color:C.muted,fontSize:13,marginBottom:20}}>Encontre o profissional ideal</div>
            <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:20}}>
              <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>TÍTULO *</label>
              <input value={title} onChange={e=>setT(e.target.value)} placeholder="ex: Montagem de estande 6x4m" style={IS}/>
              <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>DESCRIÇÃO *</label>
              <textarea value={desc} onChange={e=>setD(e.target.value)} placeholder="Descreva o serviço, local, requisitos..." style={TA}/>
              <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>CATEGORIA</label>
              <select value={cat} onChange={e=>setCat(e.target.value)} style={IS}>{CATS.map(c=><option key={c}>{c}</option>)}</select>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                <div>
                  <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>VALOR (R$) *</label>
                  <input value={budget} onChange={e=>setBu(e.target.value)} type="number" placeholder="0" style={{...IS,marginBottom:0}}/>
                </div>
                <div>
                  <label style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,display:"block",marginBottom:4}}>PRAZO</label>
                  <input value={deadline} onChange={e=>setDl(e.target.value)} placeholder="ex: 2 dias" style={{...IS,marginBottom:0}}/>
                </div>
              </div>
              <button onClick={postJob} style={{...pbStyle(C.blue,true),marginTop:16}}>Publicar serviço</button>
            </div>
          </div>
        )}

        {tab==="jobs" && (
          <div>
            <div style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Space Mono',monospace",marginBottom:20}}>Meus serviços</div>
            {myJobs.length===0 ? (
              <div style={{textAlign:"center",padding:"50px 20px",color:C.dim,border:`1px solid ${C.border}`,borderRadius:12}}>
                <div style={{fontSize:28,marginBottom:10}}>📋</div>
                <div style={{fontFamily:"'Space Mono',monospace",fontSize:13}}>Nenhum serviço publicado.</div>
                <button onClick={()=>setTab("post")} style={{...pbStyle(C.blue,false),marginTop:16}}>Publicar agora</button>
              </div>
            ) : (
              myJobs.map(job => {
                const appsJ = applications[job.id]||[];
                const aU = users.find(u=>u.username===job.assignedFreela);
                const alrRefd2 = refs.some(r=>r.from===user.username&&r.jobId===job.id);
                const stColor = job.status==="completed"?C.green:job.status==="in_progress"?C.blue:C.muted;
                const stLabel = job.status==="completed"?"Completo":job.status==="in_progress"?"Em andamento":"Aberto";
                return (
                  <div key={job.id} style={{background:C.card,border:`1px solid ${job.status==="completed"?C.green+"44":job.status==="in_progress"?C.blue+"44":C.border}`,borderRadius:12,padding:16,marginBottom:16}}>
                    <div style={{display:"flex",justifyContent:"space-between",gap:8,marginBottom:8}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:C.text}}>{job.title}</div>
                      <Tag v={stLabel} color={stColor}/>
                    </div>
                    <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:12}}>
                      <Tag v={job.category}/>
                      {job.budget && <Tag v={fmt(job.budget)} color={C.blue}/>}
                      {job.deadline && <Tag v={"Prazo: "+job.deadline} color={C.orange}/>}
                    </div>
                    {aU && (
                      <div style={{display:"flex",alignItems:"center",gap:10,background:"#0a0e14",borderRadius:8,padding:10,marginBottom:12,cursor:"pointer"}} onClick={()=>setVP(aU)}>
                        <Av u={aU} size={34}/>
                        <div style={{flex:1}}>
                          <div style={{color:C.text,fontSize:13,fontWeight:700}}>{aU.name}</div>
                          <div style={{color:C.muted,fontSize:11}}>{aU.category} · {aU.phone}</div>
                        </div>
                        <Tag v="Selecionado" color={C.green}/>
                      </div>
                    )}
                    {job.status==="open" && appsJ.length>0 && (
                      <>
                        <div style={{fontSize:11,color:C.muted,letterSpacing:1,fontWeight:600,marginBottom:8}}>CANDIDATOS ({appsJ.length})</div>
                        {appsJ.map((a,i) => {
                          const aUsr = users.find(u=>u.username===a.username);
                          return (
                            <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 0",borderTop:`1px solid ${C.border}`}}>
                              <div style={{cursor:"pointer"}} onClick={()=>aUsr&&setVP(aUsr)}>
                                <Av u={aUsr||{username:a.username,name:a.name,avatarColor:C.muted}} size={36}/>
                              </div>
                              <div style={{flex:1,minWidth:0}}>
                                <div style={{color:C.text,fontSize:13,fontWeight:700,cursor:"pointer"}} onClick={()=>aUsr&&setVP(aUsr)}>{a.name}</div>
                                <div style={{color:C.muted,fontSize:11}}>{aUsr&&aUsr.category?aUsr.category:""} · {a.phone}</div>
                                {a.msg && <div style={{color:"#9ca3af",fontSize:12,marginTop:2,fontStyle:"italic"}}>{a.msg}</div>}
                              </div>
                              <button onClick={()=>assignF(job.id,a.username)} style={{...pbStyle(C.blue,false),fontSize:11,padding:"6px 12px"}}>Selecionar</button>
                            </div>
                          );
                        })}
                      </>
                    )}
                    {job.status==="open" && appsJ.length===0 && <div style={{color:C.dim,fontSize:13}}>Aguardando candidatos...</div>}
                    {job.status==="in_progress" && <button onClick={()=>completeJob(job)} style={{...pbStyle(C.green,true),marginTop:8}}>✓ Marcar como Completo</button>}
                    {job.status==="completed" && !alrRefd2 && aU && <button onClick={()=>setVP(aU)} style={{...pbStyle(C.purple,true),marginTop:8}}>⭐ Dar referência para {aU.name}</button>}
                    {job.status==="completed" && alrRefd2 && <div style={{color:C.green,fontSize:13,fontWeight:600,marginTop:8}}>✓ Referência enviada</div>}
                    {job.status==="open" && <button onClick={()=>setJobs(p=>p.filter(j=>j.id!==job.id))} style={{...gbStyle(true),marginTop:8,fontSize:12}}>Remover serviço</button>}
                  </div>
                );
              })
            )}
          </div>
        )}

        {tab==="stats" && (
          <div>
            <div style={{fontSize:20,fontWeight:800,color:C.text,fontFamily:"'Space Mono',monospace",marginBottom:20}}>Painel de Investimento</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:24}}>
              {[
                ["TOTAL INVESTIDO",fmt(totInv),C.blue,"Serviços concluídos"],
                ["EM ANDAMENTO",fmt(totPend),C.orange,"Serviços ativos"],
                ["COMPLETOS",myJobs.filter(j=>j.status==="completed").length+"",C.green,"Finalizados"],
                ["PUBLICADOS",myJobs.length+"",C.purple,"Total"]
              ].map(([l,v,col,s]) => (
                <div key={l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:12,padding:16}}>
                  <div style={{fontSize:9,color:C.dim,letterSpacing:1,fontWeight:600,marginBottom:6}}>{l}</div>
                  <div style={{fontFamily:"'Space Mono',monospace",fontSize:22,fontWeight:700,color:col,marginBottom:4}}>{v}</div>
                  <div style={{fontSize:11,color:C.muted}}>{s}</div>
                </div>
              ))}
            </div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,color:C.blue,marginBottom:12}}>HISTÓRICO</div>
            {myJobs.length===0 ? (
              <div style={{color:C.dim,fontSize:13,textAlign:"center",padding:24,border:`1px solid ${C.border}`,borderRadius:12}}>Nenhum serviço ainda.</div>
            ) : (
              myJobs.map(job => {
                const aU = users.find(u=>u.username===job.assignedFreela);
                const vc = job.status==="completed"?C.blue:job.status==="in_progress"?C.orange:C.muted;
                const vl = job.status==="completed"?"Pago":job.status==="in_progress"?"Pendente":"Aberto";
                return (
                  <div key={job.id} style={{display:"flex",gap:12,alignItems:"center",padding:"12px 0",borderBottom:`1px solid ${C.border}`}}>
                    <div style={{flex:1}}>
                      <div style={{color:C.text,fontSize:13,fontWeight:700}}>{job.title}</div>
                      <div style={{color:C.muted,fontSize:11,marginTop:2}}>{job.date} · {job.category}</div>
                      {aU && <div style={{color:C.dim,fontSize:11}}>Freela: {aU.name}</div>}
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontFamily:"'Space Mono',monospace",fontSize:14,fontWeight:700,color:vc}}>{fmt(job.budget)}</div>
                      <Tag v={vl} color={job.status==="completed"?C.green:job.status==="in_progress"?C.orange:C.muted}/>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function AdminPanel({users,jobs,applications,refs,setJobs,onLogout}){
  const [tab,setTab] = useState("jobs");
  const totA = Object.values(applications).flat().length;
  return (
    <div style={{minHeight:"100vh",background:C.bg,fontFamily:"'DM Sans',sans-serif"}}>
      <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=DM+Sans:wght@400;600;700;800&display=swap" rel="stylesheet"/>
      <div style={{borderBottom:`1px solid ${C.border}`,padding:"14px 0",position:"sticky",top:0,background:C.bg+"f0",backdropFilter:"blur(10px)",zIndex:10}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontFamily:"'Space Mono',monospace",fontSize:16,fontWeight:700,color:C.blue}}>freela<span style={{color:C.text}}>board</span></div>
            <div style={{fontSize:10,color:C.dim}}>🔐 admin</div>
          </div>
          <button onClick={onLogout} style={{...gbStyle(false),padding:"6px 14px",fontSize:12}}>Sair</button>
        </div>
      </div>
      <div style={{borderBottom:`1px solid ${C.border}`}}>
        <div style={{maxWidth:640,margin:"0 auto",padding:"0 18px",display:"flex"}}>
          <NavBtn label={"Serviços ("+jobs.length+")"} active={tab==="jobs"} color={C.blue} onClick={()=>setTab("jobs")}/>
          <NavBtn label={"Candidaturas ("+totA+")"} active={tab==="apps"} color={C.blue} onClick={()=>setTab("apps")}/>
          <NavBtn label={"Usuários ("+users.length+")"} active={tab==="users"} color={C.blue} onClick={()=>setTab("users")}/>
        </div>
      </div>
      <div style={{maxWidth:640,margin:"0 auto",padding:"24px 18px"}}>
        {tab==="jobs" && (
          jobs.length===0 ? (
            <div style={{color:C.dim,textAlign:"center",padding:40,border:`1px solid ${C.border}`,borderRadius:12}}>Nenhum serviço.</div>
          ) : (
            jobs.map(j => (
              <div key={j.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:10,display:"flex",gap:10,alignItems:"center"}}>
                <div style={{flex:1}}>
                  <div style={{color:C.text,fontWeight:700,fontSize:14}}>{j.title}</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:4}}>
                    <Tag v={j.category}/>
                    <Tag v={j.status} color={j.status==="completed"?C.green:j.status==="in_progress"?C.blue:C.muted}/>
                    {j.budget && <Tag v={fmt(j.budget)} color={C.blue}/>}
                  </div>
                  <div style={{color:C.dim,fontSize:11,marginTop:4}}>{j.contractorUsername} · {(applications[j.id]||[]).length} candidatos</div>
                </div>
                <button onClick={()=>setJobs(p=>p.filter(x=>x.id!==j.id))} style={{background:"#ef444415",color:C.red,border:`1px solid ${C.red}33`,borderRadius:6,padding:"4px 10px",cursor:"pointer",fontSize:11}}>Remover</button>
              </div>
            ))
          )
        )}
        {tab==="apps" && (
          <div>
            {jobs.map(j => {
              const a = applications[j.id]||[];
              if(!a.length) return null;
              return (
                <div key={j.id} style={{marginBottom:20}}>
                  <div style={{color:C.blue,fontFamily:"'Space Mono',monospace",fontSize:11,marginBottom:8}}>{j.title.toUpperCase()} ({a.length})</div>
                  {a.map((x,i) => (
                    <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:12,marginBottom:8}}>
                      <div style={{color:C.text,fontWeight:700}}>{x.name}</div>
                      <div style={{color:C.blue,fontSize:13}}>{x.phone}</div>
                      {x.msg && <div style={{color:C.muted,fontSize:12,marginTop:4}}>{x.msg}</div>}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}
        {tab==="users" && (
          users.length===0 ? (
            <div style={{color:C.dim,textAlign:"center",padding:40}}>Nenhum usuário.</div>
          ) : (
            users.map((u,i) => (
              <div key={i} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:10,padding:14,marginBottom:10,display:"flex",gap:12,alignItems:"center"}}>
                <Av u={u} size={40}/>
                <div style={{flex:1}}>
                  <div style={{color:C.text,fontWeight:700}}>{u.name}</div>
                  <div style={{color:C.muted,fontSize:12}}>@{u.username} · {u.phone}</div>
                  {u.role==="freela" && <div style={{color:C.dim,fontSize:11}}>{u.category}{u.experience?" · "+u.experience:""} · <span style={{color:C.green}}>{fmt(u.earnings)} ganhos</span></div>}
                  {u.role==="contratante" && <div style={{color:C.dim,fontSize:11}}>{u.company||""} · <span style={{color:C.blue}}>{fmt(u.invested)} investidos</span></div>}
                </div>
                <Tag v={u.role} color={u.role==="freela"?C.green:C.blue}/>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
}

export default function App(){
  const [users,setUsersRaw] = useState([]);
  const [current,setCurrent] = useState(null);
  const [jobs,setJobsRaw] = useState([]);
  const [apps,setAppsRaw] = useState({});
  const [refs,setRefsRaw] = useState([]);
  const [loaded,setLoaded] = useState(false);

  useEffect(() => {
    async function load(){
      try {
        let u=null,j=null,a=null,r=null;
        try { u = await window.storage.get('fb3_users'); } catch(_){}
        try { j = await window.storage.get('fb3_jobs'); } catch(_){}
        try { a = await window.storage.get('fb3_apps'); } catch(_){}
        try { r = await window.storage.get('fb3_refs'); } catch(_){}
        if(u&&u.value) setUsersRaw(JSON.parse(u.value));
        if(j&&j.value) setJobsRaw(JSON.parse(j.value));
        if(a&&a.value) setAppsRaw(JSON.parse(a.value));
        if(r&&r.value) setRefsRaw(JSON.parse(r.value));
      } catch(_){}
      setLoaded(true);
    }
    load();
  },[]);

  useEffect(() => { if(loaded) window.storage.set('fb3_users',JSON.stringify(users)).catch(()=>{}); },[users,loaded]);
  useEffect(() => { if(loaded) window.storage.set('fb3_jobs',JSON.stringify(jobs)).catch(()=>{}); },[jobs,loaded]);
  useEffect(() => { if(loaded) window.storage.set('fb3_apps',JSON.stringify(apps)).catch(()=>{}); },[apps,loaded]);
  useEffect(() => { if(loaded) window.storage.set('fb3_refs',JSON.stringify(refs)).catch(()=>{}); },[refs,loaded]);

  const setUsers = v => setUsersRaw(typeof v==='function' ? v(users) : v);
  const setJobs  = v => setJobsRaw(typeof v==='function' ? v(jobs) : v);
  const setApps  = v => setAppsRaw(typeof v==='function' ? v(apps) : v);
  const setRefs  = v => setRefsRaw(typeof v==='function' ? v(refs) : v);

  const handleApply = (jid,data) => setApps(p => ({...p,[jid]:[...(p[jid]||[]),data]}));
  const logout = () => setCurrent(null);
  const updateUser = u => { setCurrent(u); setUsers(p => p.map(x => x.username===u.username ? u : x)); };

  if(!loaded){
    return (
      <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{fontFamily:"'Space Mono',monospace",color:C.green,fontSize:14}}>Carregando...</div>
      </div>
    );
  }

  if(!current){
    return <AuthScreen users={users} setUsers={setUsers} onLogin={u => setCurrent(u)}/>;
  }

  if(current.role==="admin"){
    return <AdminPanel users={users} jobs={jobs} applications={apps} refs={refs} setJobs={setJobs} onLogout={logout}/>;
  }

  const live = users.find(u => u.username===current.username) || current;

  if(live.role==="freela"){
    return <FreelaDash user={live} updateUser={updateUser} users={users} jobs={jobs} applications={apps} refs={refs} onApply={handleApply} onLogout={logout} setRefs={setRefs}/>;
  }

  if(live.role==="contratante"){
    return <ContratanteDash user={live} updateUser={updateUser} users={users} setUsers={setUsers} jobs={jobs} setJobs={setJobs} applications={apps} refs={refs} setRefs={setRefs} onLogout={logout}/>;
  }

  return null;
}
