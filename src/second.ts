const form1 =document.getElementById("form") as HTMLFormElement;

form1?.addEventListener("submit",(event:Event)=>{
    event.preventDefault();
    const username=(document.getElementById("username") as HTMLInputElement).value;
    const  email =(document.getElementById("email") as HTMLInputElement).value;
    const contact = (document.getElementById("contact") as HTMLInputElement).value;
    const address = (document.getElementById("address") as HTMLInputElement).value;
    console.log("username: ",username);
    console.log("Email: ",email);
    console.log("Contact: ",contact);
    console.log("Address: ",address);


})