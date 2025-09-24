const datosComunes = {
  frase:'Agradezco a Dios por cada bendición en mi vida, a mis padres por hacer este sueño realidad, por estar a mi lado en cada momento. A partir de hoy comienzan nuevos caminos por recorrer, nuevas etapas para mi vida, este día tan anhelado ha llegado y hoy queremos compartir un día inolvidable para mí.',
  imagenes:{
    imgHeader:'header',
    imgBanner1:'banner1',
    imgBanner2:'banner2',
    imgBanner3:'banner3',
    imgFondo1:'flor1',
    imgFondo2:'flor2'
  },
  fechaDia:'16',
  fechaMes:'Agosto',
  fechaYear:'2025',
  religiosa:{
    hora:'13',
    minutos:'30',
    lugar:'Parroquia de San Gerardo María Mayela',
    direccion:'M. Abasolo, 56',
    direccionCol:'Centro',
    direccionCd:'Iguala de la Independencia',
    ubicacion:'https://maps.app.goo.gl/XowKxnaZ99bm85ah8',

  },
  recepcion:{
    hora:'15',
    minutos:'00',
    lugar:'Salón Oasis',
    direccion:'Blv. H. Colegio Militar, s/n',
    direccionCol:'Americas II',
    direccionCd:'Iguala de la Independencia.',
    ubicacion:'https://maps.app.goo.gl/C6U2zGRmsw4tfBJo6'
  },
  regalos:{
    frase:'El mejor regalo es tu presencia, pero si gustas darme un Obsequio puede ser en efectivo.', //PENDIENTE
    url:'',
    numero_cuenta:'012272015227358333'
  },
  timeLine:{
    settings:{ 
      bgColor:'var(--color_card)',
      color:'var(--color_principal)',
      lineColor:'var(--color_card)'
    },
    protocol:[
      {
        id:1,
        time:'13:30 Hrs', 
        name:'Ceremonia Religiosa',
        icon:'CHURCH',
        color:'var(--color_tex)',
        textColor:'rgb(218 167 88)'
      },

      {
        id:2,
        time:'15:00 Hrs',
        name:'Recepción',
        icon:'recepcion',
        color:'var(--color_timeline)',
        textColor:'rgb(218 167 88)'
      },

      {
        id:3,
        time:'17:00 Hrs',
        name:'Comida',
        icon:'comida',
        color:'var(--color_timeline)',
        textColor:'rgb(218 167 88)'
        
      },
      {
        id:4,
        time:'18:00 Hrs',
        name:'Protocolo',
        icon:'brindis',
        color:'var(--color_timeline)',
        textColor:'rgb(218 167 88)'
      },
      {
        id:5,
        time:'19:00 Hrs',
        name:'¡A Bailar!',
        icon:'musica',
        color:'var(--color_timeline)',
        textColor:'rgb(218 167 88)'
      },
    ]
  },
  hoteles:[ //PENDIENTE
    {
      nombre:'Hotel Gran Plaza',
      direccion:'Miguel Hidalgo, 7',
      direccion_colonia:'centro, Iguala de la Independencia, Gro',
      telefono:'7333326990',
      ubicacion:'https://maps.app.goo.gl/GK7ARLS9ESHJT2pa8'
    },
    {
      nombre:'Hotel Reforma #14',
      direccion:'Refroma, 14',
      direccion_colonia:'centro, Iguala de la Independencia, Gro',
      telefono:'7331517327',
      ubicacion:'https://maps.app.goo.gl/m4UMcsUnELYm3NaH8'
    },
    {
      nombre:'Hotel Real 1900',
      direccion:'Miguel Hidalgo,6',
      direccion_colonia:'Centro, Iguala de la Independencia, Gro.',
      telefono:'7331101106',
      ubicacion:'https://maps.app.goo.gl/bcRQiHRzWotJcCNe9'
    },

  ]

}

const tipoevento={
  boda:{
    type:'boda',
    nombreNovia:'',
    nombreNovio:'',
    padresNovia:{
      papa:'',
      mama:''
    },
    padresNovio:{
      papa:'',
      mama:'',
    },
    padrinos:{
      padrino:'',
      madrina:'',
    },
    confirmacion:{
      novio:'',
      novia:''
    },
  },
  
  bautizo:{
    type:'bautizo',
    nombre:'',
    padres:{
      papa:'',
      mama:''
    },
    padrinos:{
      padrino:'',
      madrina:''
    }
  },
  
  XV:{
    type:'xv',
    nombre:'Danna Charetzi',
    padres:{
      papa:'David Marron',
      mama:'Charetzi Rosendo'
    },
    padrinos:{
      padrino:'',
      madrina:''
    },
    confirmacion:'7361089436' 
  }
}

const getData = (type)=>{
  return {...datosComunes, ...tipoevento[type]}
}

export default getData

