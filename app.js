const datos = [

{
municipio:"BUCARAMANGA",
nombre:"Centro de Atención y Diagnóstico de Enfermedades Infecciosas - CDI",
nivel:"No aplica",
direccion:"Cra 37 # 51-126",
horario:"Lunes a Viernes 6:45 a 12 y 2 a 6 PM, Sábado 8 a 12",
observacion:"Atención Riesgo Biológico",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Los Comuneros Hospital Universitario de Bucaramanga",
nivel:"Nivel 4",
direccion:"Cra 27 #30-15",
horario:"24 Horas",
observacion:"IPS Hospitalaria Urgencias",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Clínica de Urgencias de Bucaramanga",
nivel:"Nivel 4",
direccion:"Cra 33 #53-27",
horario:"24 Horas",
observacion:"IPS Hospitalaria Urgencias",
antidoto:true
},

{
municipio:"BUCARAMANGA",
nombre:"Ambulancia Rescate 467",
nivel:"No aplica",
direccion:"Cra 30 #59-38",
horario:"24 Horas",
observacion:"Ambulancias",
antidoto:false
},

{
municipio:"BUCARAMANGA",
nombre:"Centro Médico Quirúrgico La Riviera",
nivel:"Nivel 2",
direccion:"CLL 51 #38-53",
horario:"Lunes a Sábado 9 AM - 8 PM",
observacion:"Consulta Externa Prioritaria y Rehabilitación",
antidoto:false
},

{
municipio:"FLORIDABLANCA",
nombre:"Fundación Cardiovascular de Colombia",
nivel:"Nivel 4",
direccion:"CLL 155A #23-58",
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
direccion:"CLL 158 # 20 95",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA -URGENCIAS",
antidoto:false
},

{
municipio:"BARRANCABERMEJA",
nombre:"CLINICA SAN JOSE SAS",
nivel:"Nivel 4",
direccion:"CLL 47 # 28 - 15",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA",
antidoto:true
},

{
municipio:"BARRANCABERMEJA",
nombre:"UNIDAD CLINICA SAN NICOLAS",
nivel:"Nivel 2",
direccion:"CLL 47 # 28 - 72",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"BARRANCABERMEJA",
nombre:"CENTRO MEDICO QUIRURGICO LA RIVERA",
nivel:"Nivel 2",
direccion:"CRA 25 # 44 - 50 RECREO",
horario:"LUNES A SABADO 9 AM A 8 PM, DOMINGO 7 AM A 5 PM",
observacion:"CONSULTA EXTERNA, PRIORITARIA Y REHABILITACION",
antidoto:false
}, 

{
municipio:"SOCORRO",
nombre:"E.S.E. HOSPITAL REGIONAL MANUELA BELTRAN",
nivel:"Nivel 3",
direccion:"CRA 16 # 9 - 53",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:true
},

{
municipio:"BARBOSA",
nombre:"HOSPITAL INTEGRADO SAN BERNARDO",
nivel:"Nivel 1",
direccion:"CRA 9 # 15 - 44",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"MALAGA",
nombre:"E.S.E. HOSPITAL REGIONAL GARCIA ROVIRA",
nivel:"Nivel 2",
direccion:"CRA 7 # 15 - 80",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"SABANA DE TORRES",
nombre:"HOSPITAL INTEGRADO SABANA DE TORRES",
nivel:"Nivel 2",
direccion:"CLL 14 # 9-50 BARRIO CARVAJAL",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"PUERTO WILCHES",
nombre:"HOSPITAL EDMUNDO GERMAN ARIAS DUARTE",
nivel:"Nivel 2",
direccion:"CRA 3 # 2-56 BARRIO CENTRO",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"SAN ALBERTO",
nombre:"HOSPITAL LAZARO ALFONSO HERNANDEZ LARA",
nivel:"Nivel 1",
direccion:"CLL 2 # 6B-40",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:false
},

{
municipio:"AGUACHICA",
nombre:"CLINICA DE ESPECIALISTAS MARIA AUXILIADORA",
nivel:"Nivel 3",
direccion:"CLL 5 # 32-07",
horario:"24 Horas",
observacion:"IPS HOSPITALARIA - URGENCIAS",
antidoto:true
},

{
municipio:"AGUACHICA",
nombre:"HOSPITAL REGIONAL AGUACHICA JOSE DAVID PADILLA",
nivel:"Nivel 1",
direccion:"CLL 5 # 30A-56",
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
📍 ${item.municipio}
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
📍 Mapa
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
.getElementById("txtBuscar")
.addEventListener("keyup",buscar);

document
.getElementById("cmbMunicipio")
.addEventListener("change",buscar);

function buscar(){

const texto =
document
.getElementById("txtBuscar")
.value
.toLowerCase();

const municipio =
document
.getElementById("cmbMunicipio")
.value;

const resultado =
datos.filter(x=>

(x.nombre.toLowerCase().includes(texto)
||
x.municipio.toLowerCase().includes(texto))

&&

(municipio === ""
||
x.municipio === municipio)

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

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("service-worker.js")
            .then(() => {

                console.log("Service Worker registrado");

            });

    });

}