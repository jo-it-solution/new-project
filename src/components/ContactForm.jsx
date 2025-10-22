import React, { useState } from "react";

import Button from "./ui/Button";
import CustomInputText from "./ui/InputText";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
   
    console.log({ name, email, subject, message });
    alert(` Message submitted   ${name} , ${email} ,${subject} , ${message}`);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} >
      <h3>Contact Us</h3>
      <CustomInputText
        label="Name"
        value={name}
        onChange={setName}
        placeholder=""
      />
      <CustomInputText
        name="email"
        label="Email"
        value={email}
        onChange={setEmail}
        placeholder=""
      />
      <CustomInputText
        name="subject"
        label="Subject"
        value={subject}
        onChange={setSubject}
        placeholder=""
      />
      <CustomInputText
        name="message"
        label="Message"
        value={message}
        onChange={setMessage}
        placeholder=""
        type="textarea"
      />
      <div className="btn-submit">
        <Button variant="primary">Submit</Button>
      </div>
    </form>
  );
}
