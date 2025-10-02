const express = require('express');
const app = express();

//funcion que simula el proceso sincrono

function esperarSincrono(ms){
   const inicio = Date.now();
   //bucle "ocupado" hasta alcanzar el tiempo solicitado
   while(Date.now() - inicio < ms){
      //no hacemos nada, solo consumimos CPU
   }
}

//funcion que simula el proceso asincrono

function esperaAsincrono(ms){
   return new Promise ((resolver) =>{
      setTimeout(() => resolver(), ms);
   });
}

//creamos una instancia
//protocolo http
//tipo: getm post, put, delete
//Una api es accesible en el navegador a traves de la url, pero el navegador tiene una limitación, solo puede procesar apis de tipo get
//get http://localhost:3000

//hacemos uso de la instancia}
//Solicitud de tipo get
  //necesito darle una ubicacion o algo donde dirigirse, o podemos acceder a una direccion raizo de partida solo funciona
  //en backen neceitamos crear rutas y declararlas, siempre hayq ue dar una ruta de acceso para la api
  //tipo de ´peticion, direccion o ruta, parametro(requerimiento, respuesta)
 app.get("/", (req,res) => {
    res.send("hola mundo desde express")
 }) 

 //APi que llama a la funcion esperaSincrona
//GET http://localhost:3000/sincrona?ms=20000

app.get("/sincrona", (req,res) => {
   //leemos el tiempo en ms desde la query; si no envian, usamos 2000 ms
   const ms = Number(req.query.ms ?? 2000)
   const t0 = Date.now();

   esperarSincrono(ms); //bloqueo
   const transcurrido = Date.now() - t0;   

   res.json({
      endpoint:"/sincrona",
      descripcion: "simulacion SINCRONA: bloqueo el servidor el tiempo indicado para la solicitud",
      solicitado_ms: ms,
      transcurrido_ms : transcurrido,
      nota: "mientras esto se ejecuta, otras peticiones deben esperar, prueba llamar / en otra pestaña del navegador para comprobarlo"
   });
 }); 

 //API para llamar a la funcion asincrona
 //GET http://localhost:3000/Asincrona?ms=20000
 
app.get("/Asincrona", async (req,res) => {
   const ms = Number(req.query.ms ?? 2000);
   const t0 = Date.now();
   await esperaAsincrono(ms); // no bloqueante
   const transcurrido = Date.now() - t0;
   res.json({
      endpoint:"/Asincrona",
      descripcion: "simulacion ASINCRONA: bloqueo el servidor el tiempo indicado para la solicitud",
      solicitado_ms: ms,
      transcurrido_ms : transcurrido,
      nota: "mientras esto se ejecuta, otras peticiones deben no esperar, prueba llamar / en otra pestaña del navegador para comprobarlo"
   });

});
 //declaramos el puerto a usar

 const PORT = 3000

 //levantamos el servicio con lisen

 app.listen(PORT, () =>{
    console.log(`servidor corriendo en http://localhost:${PORT}`);
 })