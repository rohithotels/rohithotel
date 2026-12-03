// Replace this placeholder with the hotel's WhatsApp number, country code + number, digits only.
const HOTEL_WHATSAPP = "91XXXXXXXXXX";
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");
menu?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
const inDate=document.getElementById("checkin"),outDate=document.getElementById("checkout");
const today=new Date();const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
inDate.min=localToday;outDate.min=localToday;
inDate.addEventListener("change",()=>{outDate.min=inDate.value;if(outDate.value&&outDate.value<=inDate.value)outDate.value="";});
function enquire(){
 if(HOTEL_WHATSAPP.includes("X")){alert("Please add the hotel's WhatsApp number in script.js first.");return;}
 const checkin=inDate.value,checkout=outDate.value;
 if(!checkin||!checkout||checkout<=checkin){alert("Please select valid check-in and check-out dates.");return;}
 const msg="Hello ROHIT HOTEL, I would like to enquire about a booking.\nRoom: "+document.getElementById("room").value+"\nCheck-in: "+checkin+"\nCheck-out: "+checkout+"\nGuests: "+document.getElementById("guests").value+"\nPlease share availability and final price.";
 window.open("https://wa.me/"+HOTEL_WHATSAPP+"?text="+encodeURIComponent(msg),"_blank","noopener");
}
document.getElementById("bookingForm").addEventListener("submit",e=>{e.preventDefault();enquire();});
document.querySelectorAll("[data-room]").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("room").value=btn.dataset.room;document.getElementById("booking").scrollIntoView({behavior:"smooth"});}));
document.getElementById("year").textContent=new Date().getFullYear();