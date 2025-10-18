import React from 'react';
 


function Form() {
  return (
   <form>
   <h1>Admission form</h1>
      <input type="text" name="name" placeholder="Enter your name" />
      <input type="email" name="email" placeholder="Enter your email" />
      <input type="number" name="contact" placeholder="Enter your contact number" />
      <input type="text" name="address" placeholder="Enter your address" />
      <input type="text" name="message" placeholder="Write your message" /> 
    <button type="submit">submit</button> 
    
  </form>
  );
}

export default Form;