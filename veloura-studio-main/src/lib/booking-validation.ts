export type BookingDetails={service:string;stylist:string;date:string;time:string;name:string;email:string;phone:string;notes:string};
export const demoSlots=['10:00 am','11:30 am','1:00 pm','2:30 pm','4:00 pm'];
export function todayLocal(){const date=new Date();return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;}
export function validEmail(email:string){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);}
export function validateBooking(values:BookingDetails,step:number,today=todayLocal()){
 const errors:Record<string,string>={};
 if(step===1){if(!values.service)errors['service']='Please choose a service.';if(!values.stylist)errors['stylist']='Please choose a stylist or no preference.';if(!values.date)errors['date']='Please select your appointment date.';else if(values.date<today)errors['date']='Please choose today or a future date.';if(!demoSlots.includes(values.time))errors['time']='Please choose an available time.';}
 if(step===2){if(values.name.trim().length<2)errors['name']='Please enter your full name.';if(!validEmail(values.email))errors['email']='Please enter a valid email address.';if(!/^\+?[\d\s().-]+$/.test(values.phone)||values.phone.replace(/\D/g,'').length<7||values.phone.replace(/\D/g,'').length>15)errors['phone']='Please enter a valid phone number (7–15 digits).';}
 return errors;
}
export function validateContact(values:{name:string;email:string;subject:string;message:string}){const errors:Record<string,string>={};if(!values.name.trim())errors['name']='Please enter your name.';if(!validEmail(values.email))errors['email']='Please enter a valid email address.';if(!values.subject.trim())errors['subject']='Please enter a subject.';if(!values.message.trim())errors['message']='Please enter your message.';return errors;}
