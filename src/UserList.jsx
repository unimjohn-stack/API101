import axios from "axios"
import { useEffect, useState } from "react"

const UserList = () => {

    const [listUser, setListUser] = useState([]);

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
             .then((response) => {
                setListUser(response.data);
             })
             .catch((error) => {
                console.log(error)
             });
    }, []);

  return (
    <div className="container">
        <h1>List of Users</h1>
        {listUser.map((user) => (
            <div className="card" key={user.id}>
                <h2>{user.name}</h2>
                <p>{user.email}</p>
                <p>{user.phone}</p>
            </div>
        ))}
    </div>
  )
}

export default UserList