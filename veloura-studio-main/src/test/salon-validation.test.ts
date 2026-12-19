import { describe,it,expect } from 'vitest';
import { validateBooking, validateContact, type BookingDetails } from '@/lib/booking-validation';
const valid:BookingDetails={service:'haircut',stylist:'No preference',date:'2026-12-01',time:'10:00 am',name:'Jane Smith',email:'jane@example.com',phone:'+44 7700 900123',notes:''};
describe('Appointment demo rules',()=>{
 it('requires a service, stylist, date and available time',()=>{expect(Object.keys(validateBooking({...valid,service:'',stylist:'',date:'',time:''},1,'2026-11-24'))).toEqual(['service','stylist','date','time']);});
 it('rejects a date in the past',()=>{expect(validateBooking({...valid,date:'2026-11-23'},1,'2026-11-24')['date']).toBeDefined();expect(validateBooking({...valid,date:'2026-11-24'},1,'2026-11-24')['date']).toBeUndefined();});
 it('requires full name, valid email and phone',()=>{expect(Object.keys(validateBooking({...valid,name:'',email:'invalid',phone:'123'},2))).toEqual(['name','email','phone']);expect(validateBooking(valid,2)).toEqual({});});
 it('accepts only sample available times',()=>{expect(validateBooking({...valid,time:'3:17 am'},1,'2026-11-24')['time']).toBeDefined();});
});
describe('Contact demo rules',()=>{
 it('prevents empty submissions',()=>{expect(Object.keys(validateContact({name:'',email:'',subject:'',message:''}))).toHaveLength(4);});
 it('requires a valid email',()=>{expect(validateContact({name:'Jane',email:'invalid',subject:'Hair',message:'Hello'})['email']).toBeDefined();expect(validateContact({name:'Jane',email:'jane@example.com',subject:'Hair',message:'Hello'})).toEqual({});});
});
