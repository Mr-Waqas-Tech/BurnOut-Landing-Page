import "./styles/ContactComp.css"
const ContactComp = () => {
  return (
    <>
    <div className="contact-form" id="contact">
     <h1>Get in Touch</h1>
     <p>Our work is the presentation of our capabilities.</p>
     <form >
        <div className="labels">
<label htmlFor="">Name</label>

<label htmlFor=""  className="input-tel">Phone Number</label>

<label htmlFor=""  className="input-email">Email address</label>
</div>
<div className="inputs">
    <input type="text" /><input type="tel" /><input type="email" />
</div>
<div className="fieldset">
    <label htmlFor="">Enter your Message</label><br />
    <textarea name="" id="">

    </textarea>
<input className="btn" type="submit" />

</div>
     </form>
    </div>
    </>
  )
}

export default ContactComp