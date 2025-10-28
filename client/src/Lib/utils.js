//function format message a time
//date/time ko readable format me convert karne ke liye use
export function formatMessageTime(date){
    return new Date(date).toLocaleTimeString("en-US",{
        hour:"2-digit",
        minute:"2-digit",
        hour12:false,
    })
}