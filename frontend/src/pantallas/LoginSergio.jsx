import React, { useState } from "react";
import { Box, TextField, Button, Typography, Link, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function LoginSergio(){
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const nav = useNavigate();

  async function iniciar(e){
    e.preventDefault();
    const r = await fetch("/api/auth/iniciar", {
      method: "POST",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({ usuario, clave })
    });
    if(r.ok) alert("Acceso concedido");
    else alert("Datos inválidos");
  }

  return (
    <Box sx={{
      display:"flex", alignItems:"center", justifyContent:"center",
      height:"100vh", backgroundColor:"#0d1117"
    }}>
      <Paper elevation={6} sx={{
        p:5, width:"100%", maxWidth:500, backgroundColor:"#161b22",
        color:"#c9d1d9", borderRadius:4
      }}>
        <Typography variant="h4" sx={{ mb:4, color:"#58a6ff", textAlign:"center" }}>
          Ingreso al sistema
        </Typography>
        <Box component="form" onSubmit={iniciar}>
          <TextField
            label="Usuario o correo"
            variant="filled"
            fullWidth
            sx={{ mb:3, input: { color:"#c9d1d9" }, label:{ color:"#8b949e" } }}
            value={usuario}
            onChange={e=>setUsuario(e.target.value)}
          />
          <TextField
            type="password"
            label="Contraseña"
            variant="filled"
            fullWidth
            sx={{ mb:4, input: { color:"#c9d1d9" }, label:{ color:"#8b949e" } }}
            value={clave}
            onChange={e=>setClave(e.target.value)}
          />
          <Button type="submit" variant="contained" fullWidth sx={{
            py:1.5, fontSize:"1.1rem", backgroundColor:"#238636",
            "&:hover":{ backgroundColor:"#2ea043" }
          }}>
            Entrar
          </Button>
          <Box sx={{ display:"flex", justifyContent:"space-between", mt:3 }}>
            <Link component="button" onClick={()=>nav("/registro")} sx={{ color:"#58a6ff" }}>
              Crear cuenta
            </Link>
            <Link component="button" onClick={()=>alert("Función visual")} sx={{ color:"#58a6ff" }}>
              Olvidé mi clave
            </Link>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
