export const plans = [
  {id:'sencilla',label:'Habitación sencilla',subtitle:'Para viajeros individuales o parejas',description:'Una opción básica y acogedora para descansar durante tu visita.',photo:'/images/habitacion-azul.webp',photoId:'habitacion-azul',features:['Cama cómoda','Baño privado','Wi-Fi','Aire acondicionado','Desayuno incluido','Televisor']},
  {id:'doble',label:'Habitación doble',subtitle:'Comodidad para dos',description:'Espacio más amplio y comodidades para una estadía en pareja.',photo:'/images/habitacion-rosa.webp',photoId:'habitacion-rosa',features:['Cama doble amplia','Baño privado','Wi-Fi','Aire acondicionado','Desayuno incluido','Televisor']},
  {id:'familiar',label:'Habitación familiar (triple)',subtitle:'Una opción para viajar en familia',description:'Espacio para una estadía familiar. Confirma distribución de camas y capacidad al reservar.',photo:'/images/habitacion-grupo.webp',photoId:'habitacion-grupo',features:['Camas para varios huéspedes','Baño privado','Área de sala','Desayuno para todos','Wi-Fi','Televisor']},
  {id:'semanal',label:'Paquete semanal',subtitle:'7 noches',description:'Consulta las condiciones de la tarifa preferencial para estancias prolongadas.',photo:'/images/terraza.webp',photoId:'',features:['Habitación a elegir','Desayunos diarios','Limpieza','Wi-Fi','Estacionamiento','Tarifa preferencial']},
];
export function planReservationUrl(id:string,photoId?:string):string{
 const query=new URLSearchParams({tipo:id});
 if(photoId)query.set('habitacion',photoId);
 return '/reservaciones/?'+query.toString();
}
