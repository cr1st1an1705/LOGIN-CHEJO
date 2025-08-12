import React, { useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function RegistroSergio(){
  const nav = useNavigate();
  const [f, setF] = useState({
    nombre:"", nombre_usuario:"", apellido:"", correo:"",
    contrasena:"", dpi:"", fecha_nacimiento:""
  });
  function onChange(e){ setF({...f, [e.target.name]: e.target.value}); }

  async function crear(e){
    e.preventDefault();
    const r = await fetch("/api/usuarios/crear", {
      method:"POST", headers:{ "Content-Type":"application/json" },
      body: JSON.stringify(f)
    });
    if(r.ok) alert("Cuenta creada");
    else alert("Error al crear");
  }

  return (
    <Box sx={{
      display:"flex", alignItems:"center", justifyContent:"center",
      height:"100vh", backgroundColor:"#0d1117"
    }}>
      <Paper elevation={6} sx={{
        p:5, width:"100%", maxWidth:600, backgroundColor:"#161b22",
        color:"#c9d1d9", borderRadius:4
      }}>
        <Typography variant="h4" sx={{ mb:4, color:"#58a6ff", textAlign:"center" }}>
          Registro
        </Typography>
        <Box component="form" onSubmit={crear} sx={{
          display:"grid", gap:3, gridTemplateColumns:{ xs:"1fr", sm:"1fr 1fr" }
        }}>
          <TextField label="Nombre" name="nombre" value={f.nombre} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="Apellido" name="apellido" value={f.apellido} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="Usuario" name="nombre_usuario" value={f.nombre_usuario} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="Correo" type="email" name="correo" value={f.correo} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="Contraseña" type="password" name="contrasena" value={f.contrasena} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="DPI" name="dpi" value={f.dpi} onChange={onChange}
            variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <TextField label="Fecha de nacimiento" type="date" name="fecha_nacimiento" value={f.fecha_nacimiento} onChange={onChange}
            InputLabelProps={{ shrink:true }} variant="filled" sx={{ input:{color:"#c9d1d9"}, label:{color:"#8b949e"} }}/>
          <Box sx={{ gridColumn:{ xs:"auto", sm:"1 / span 2" }, display:"flex", gap:2 }}>
            <Button type="submit" variant="contained" sx={{
              flex:1, py:1.5, fontSize:"1.1rem", backgroundColor:"#238636",
              "&:hover":{ backgroundColor:"#2ea043" }
            }}>Crear</Button>
            <Button variant="outlined" onClick={()=>nav("/")} sx={{
              flex:1, py:1.5, fontSize:"1.1rem", borderColor:"#58a6ff", color:"#58a6ff",
              "&:hover":{ borderColor:"#1f6feb", color:"#1f6feb" }
            }}>Volver</Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
