export const rooms = [
  {id:'habitacion-azul', label:'Habitación con cortinas azules', description:'Conoce uno de nuestros espacios de descanso.'},
  {id:'habitacion-grupo', label:'Habitación con tres camas fotografiadas', description:'Consulta capacidad y disponibilidad según tus fechas.'},
  {id:'habitacion-rosa', label:'Habitación con cortinas rosadas', description:'Consulta las opciones y tarifas de alojamiento.'},
  {id:'habitacion', label:'Dormitorio con televisor', description:'Confirma sus comodidades al reservar.'},
  {id:'habitacion-azul-2', label:'Dormitorio con cama y mesita', description:'Consulta disponibilidad.'},
  {id:'habitacion-roja', label:'Dormitorio con cortinas rojas', description:'Consulta disponibilidad.'},
  {id:'habitacion-perchero', label:'Habitación con perchero', description:'Consulta disponibilidad.'},
].map(room=>({...room, photo:'/images/'+room.id+'.webp'}));
export function reservationUrl(id:string){
  return '/reservaciones/?habitacion='+encodeURIComponent(id);
}
