import React, { useState } from "react";


const Contact = () => {

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });

  // input data
  const getUserData = (event) => {

    const name = event.target.name;
    const value = event.target.value;

    setUser({
      ...user,
      [name]: value,
    });
  };

  // submit data
  const postData = async (e) => {

    e.preventDefault();

    const { name, email, phone, address, message } = user;

    // firebase database
    const res = await fetch(
      "https://contact-in-react-js-default-rtdb.firebaseio.com/contact-in-react-js.json",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          email,
          phone,
          address,
          message,
        }),
      }
    );

    // success
    if (res) {

      alert("Message Sent Successfully 👍");

      setUser({
        name: "",
        email: "",
        phone: "",
        address: "",
        message: "",
      });

    } else {
      alert("Something Went Wrong ❌");
    }
  };

  return (
    <div id="contact">

      <form className="contact-form" method="POST" onSubmit={postData}>

        <h1>Contact Us</h1>

        {/* first row */}
        <div className="input-row">

          <div className="input-group">
            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              name="name"
              value={user.name}
              onChange={getUserData}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email address"
              name="email"
              value={user.email}
              onChange={getUserData}
              required
            />
          </div>

        </div>

        {/* second row */}
        <div className="input-row">

          <div className="input-group">
            <label>Mobile Number</label>

            <input
              type="text"
              placeholder="Enter your phone number"
              name="phone"
              value={user.phone}
              onChange={getUserData}
              required
            />
          </div>

          <div className="input-group">
            <label>Address</label>

            <input
              type="text"
              placeholder="Enter your address"
              name="address"
              value={user.address}
              onChange={getUserData}
              required
            />
          </div>

        </div>

        {/* message */}
        <div className="input-group full-width">

          <label>Message</label>

          <textarea
            placeholder="Your message here..."
            name="message"
            value={user.message}
            onChange={getUserData}
            required
          ></textarea>

        </div>

        <button type="submit">Submit</button>

      </form>

    </div>
  );
};

export default Contact;