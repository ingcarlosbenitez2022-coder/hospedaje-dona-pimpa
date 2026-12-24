export type BookingDetails = {arrival:string, departure:string, adults:string, children:string, notes:string, roomLabel?:string, roomPhoto?:string, planLabel?:string};
export function makeBookingLink(details:BookingDetails, origin:string):string{
  const message=[
    'Hola, quisiera consultar disponibilidad en Hospedaje Doña Pimpa.',
    ...(details.planLabel?['Tipo de habitación o plan: '+details.planLabel]:[]),
    'Habitación de preferencia: '+(details.roomLabel||'Sin preferencia'),
    ...(details.roomPhoto?['Foto de referencia: '+new URL(details.roomPhoto,origin).href]:[]),
    'Llegada: '+details.arrival,
    'Salida: '+details.departure,
    'Adultos: '+details.adults,
    'Niños: '+details.children,
    ...(details.notes.trim()?['Notas: '+details.notes.trim()]:[]),
  ].join('\n');
  return 'https://wa.me/18493441290?text='+encodeURIComponent(message);
}
