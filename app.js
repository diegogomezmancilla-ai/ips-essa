const datos = [

{
municipio:"BUCARAMANGA",
nombre:"Centro de Atención y Diagnóstico de Enfermedades Infecciosas - CDI",
nivel:"No aplica",
direccion:"Carrera 37 # 51-126",
horario:"Lunes a Viernes 6:45am a 12:00pm y 2:00pm a 6:00pm, Sábado 8am a 12pm",
observacion:"Atención Riesgo Biológico",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Los Comuneros Hospital Universitario de Bucaramanga",
nivel:"Nivel 4",
direccion:"Carrera 27 # 30-15",
horario:"24 Horas",
observacion:"IPS Hospitalaria Urgencias",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Clínica de Urgencias de Bucaramanga",
nivel:"Nivel 4",
direccion:"Carrera 33 # 53-27",
horario:"24 Horas",
observacion:"IPS Hospitalaria Urgencias",
antidoto:true
},

{
municipio:"BUCARAMANGA",
nombre:"Ambulancia Rescate 467",
nivel:"No aplica",
direccion:"Carrera 30 # 59-38",
horario:"24 Horas",
observacion:"Ambulancias",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Centro Médico Quirúrgico La Riviera",
nivel:"Nivel 2",
direccion:"Calle 51 # 38-53",
horario:"Lunes a Sábado 9:00am - 8:00pm",
observacion:"Consulta Externa Prioritaria y Rehabilitación",
antidoto:false
},

{
municipio:"FLORIDABLANCA",
nombre:"Fundación Cardiovascular de Colombia",
nivel:"Nivel 4",
direccion:"Calle 155A # 23-58",
horario:"24 Horas",
observacion:"IPS Hospitalaria",
antidoto:false
},

{
municipio:"FLORIDABLANCA",
nombre:"FOSCAL",
nivel:"Nivel 4",
direccion:"Autopista Floridablanca",
horario:"24 Horas",
observacion:"IPS Hospitalaria",
antidoto:true
},

{
municipio:"FLORIDABLANCA",
nombre:"FUNDACION FOSUNAB",
nivel:"Nivel 4",
direccion:"Calle 158 # 20-95",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA -URGENCIAS",
antidoto:false
},

{
municipio:"BARRANCABERMEJA",
nombre:"CLINICA SAN JOSE SAS",
nivel:"Nivel 4",
direccion:"Calle 47 # 28-15",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA",
antidoto:true
},

{
municipio:"BARRANCABERMEJA",
nombre:"UNIDAD CLINICA SAN NICOLAS",
nivel:"Nivel 2",
direccion:"Calle 47 # 28-72",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"BARRANCABERMEJA",
nombre:"CENTRO MEDICO QUIRURGICO LA RIVERA",
nivel:"Nivel 2",
direccion:"Carrera 25 # 44 - 50 RECREO",
horario:"Lunes a Sábado 9:00am A 8:00pm, Domingo 7:00am A 5:00pm",
observacion:"CONSULTA EXTERNA, PRIORITARIA Y REHABILITACION",
antidoto:false
}, 

{
municipio:"SOCORRO",
nombre:"E.S.E. HOSPITAL REGIONAL MANUELA BELTRAN",
nivel:"Nivel 3",
direccion:"Carrera 16 # 9-53",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:true
},

{
municipio:"BARBOSA",
nombre:"HOSPITAL INTEGRADO SAN BERNARDO",
nivel:"Nivel 1",
direccion:"Carrera 9 # 15-44",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"MALAGA",
nombre:"E.S.E. HOSPITAL REGIONAL GARCIA ROVIRA",
nivel:"Nivel 2",
direccion:"Carrera 7 # 15-80",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"SABANA DE TORRES",
nombre:"HOSPITAL INTEGRADO SABANA DE TORRES",
nivel:"Nivel 2",
direccion:"Calle 14 # 9-50 Barrio Carvajal",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"PUERTO WILCHES",
nombre:"HOSPITAL EDMUNDO GERMAN ARIAS DUARTE",
nivel:"Nivel 2",
direccion:"Carrera 3 # 2-56 Barrio Centro",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"SAN ALBERTO",
nombre:"HOSPITAL LAZARO ALFONSO HERNANDEZ LARA",
nivel:"Nivel 1",
direccion:"Calle 2 # 6B-40",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"AGUACHICA",
nombre:"CLINICA DE ESPECIALISTAS MARIA AUXILIADORA",
nivel:"Nivel 3",
direccion:"Calle 5 # 32-07",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:true
},

{
municipio:"AGUACHICA",
nombre:"HOSPITAL REGIONAL AGUACHICA JOSE DAVID PADILLA",
nivel:"Nivel 1",
direccion:"Calle 5 # 30A-56",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
}

];

const contenedor =
document.getElementById("contenedorIPS");

function cargarMunicipios(){

const municipios =
[...new Set(datos.map(x=>x.municipio))];

const combo =
document.getElementById("cmbMunicipio");

municipios.forEach(m=>{

const option =
document.createElement("option");

option.value=m;
option.textContent=m;

combo.appendChild(option);

});

}

function pintar(lista){

document.getElementById("contadorIPS").innerHTML = `<div class="contador">IPS encontradas: ${lista.length}</div>`;

contenedor.innerHTML="";

lista.forEach(item=>{

contenedor.innerHTML += `

<div class="card">

<div class="encabezado-card">
<h2>${item.nombre}</h2>
<span class="nivel">${item.nivel}</span>
</div>

<div class="municipio">
${item.municipio}
</div>

<div class="info">
📌 ${item.direccion}
</div>

<div class="info">
⏰ ${item.horario}
</div>

<div class="info">
${item.observacion}
</div>

${item.antidoto
? '<span class="badge antidoto">🐍 Suero Antiofídico</span>'
: ''
}

<div class="botones">

<a
class="mapa"
target="_blank"
href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.nombre + ' ' + item.municipio)}">
Mapa
</a>


</div>

</div>

`;

});

}

function filtrarAntidoto(){

pintar(
datos.filter(x => x.antidoto)
);

}

function mostrarTodas(){

pintar(datos);

}

document
.getElementById("cmbMunicipio")
.addEventListener("change",buscar);

function buscar(){

    const municipio =
    document.getElementById("cmbMunicipio").value;

    const resultado =
    datos.filter(x =>

        municipio === "" ||
        x.municipio === municipio

    );

    pintar(resultado);

}

cargarMunicipios();
mostrarTodas();

const modal = document.getElementById("modalEmergencia");

document.getElementById("btnEmergencia")
.addEventListener("click", () => {

    modal.style.display = "flex";

});

document.getElementById("cerrarModal")
.addEventListener("click", () => {

    modal.style.display = "none";

});

modal.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", async () => {
        try {
            const registro = await navigator.serviceWorker.register(
                "./service-worker.js",
                { updateViaCache: "none" }
            );

            console.log("Service Worker registrado");

            await registro.update();

            console.log("Actualizaciones verificadas");

        } catch (error) {
            console.error("Error en Service Worker:", error);
        }
    });
}

// ACTUALIZAR LOGO AL ABRIR LA APLICACIÓN
async function actualizarLogoRun() {

  const logo = document.getElementById("logoRun");

  if (!logo || !navigator.onLine) return;

  try {

    const respuesta = await fetch("./logoRun.png", {
      cache: "no-cache"
    });

    if (!respuesta.ok) return;

    const imagen = await respuesta.blob();
    const nuevaURL = URL.createObjectURL(imagen);

    logo.onload = () => URL.revokeObjectURL(nuevaURL);
    logo.src = nuevaURL;

    console.log("Logo actualizado correctamente");

  } catch (error) {

    console.log("Se mantiene el logo almacenado");

  }

}

window.addEventListener("load", actualizarLogoRun);
