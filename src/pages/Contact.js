import React, {useState} from 'react';

function Contact(){
  const[formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value }= e.target;
    setFormData(prevState => ({...prevState, [name]:value }))
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name:'', email:'', message:''});
  };

  return(
    <div className="contact-page">
      <h2>Get in Touch</h2>
      <form onSubmit={handleSubmit} className="contact-form">
      <div className="form-group">
        <label>Name:</label>
        <input type="text" name="name" value={formData.name}
        onChange={handleChange} required />
      

      </div>
     <div className="form-group" >
      <label>Email:</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} required/>
      
        
     
     </div>
     <div className="form-group">
      <label>Message/Feedback:</label>
      <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required/>
     </div>
     <button type="submit" className="submit-btn">Send Message</button>
     </form>
    </div>
  );


  
}
export default Contact;