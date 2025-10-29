import React from "react";

const Users = () => {
  const handleAddUsers = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log("New User Added!", name, email);
    const newUser = {name, email}
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        'Content-Type': "application/json"
      },
      body: JSON.stringify(newUser)
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after post data", data)
        if (data.insertedId) {
          alert("users added successfully");
          e.target.reset()
        }
      });
  };

  return (
    <div>
      <form onSubmit={handleAddUsers}>
        <input type="text" name="name" placeholder="your name" />
        <br />
        <input type="email" name="email" placeholder="your email" />
        <br />
        <input type="submit" value="Add User" />
      </form>
    </div>
  );
};

export default Users;
