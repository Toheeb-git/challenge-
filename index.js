 const UserContainer = document.querySelector("#userContainer");



const fetchUser = () => {
    fetch("https://dummyjson.com/users")
    .then((res) => res.json())
    .then((data) => {
    const users = data.users;
    let LimitedUser = users.slice(0, 16)
    LimitedUser.forEach ((p) =>{
      const usersEl = document.createElement("div");
      usersEl.classList.add("user");
      usersEl.innerHTML =`<img src= ${p.image} alt = ${p.firstname}/>
      <h2>${p.firstName} ${p.lastName} </h2>
      <p>Age: ${p.age}</p>
      <p>Gender: ${p.gender}</p>
      <p>Email: ${p.email}</p>
      `
   UserContainer.appendChild(usersEl);
    })
    })
    .catch((err) => console.error(err))
 }
 fetchUser();