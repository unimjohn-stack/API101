# User List App

A simple React application that fetches and displays a list of users from the JSONPlaceholder API using Axios.

## Features

- Fetches user data from an external API
- Uses React Hooks (`useState` and `useEffect`)
- Displays users in cards
- Responsive and easy-to-read layout
- Error handling for failed requests

## Technologies Used

- React
- Vite
- Axios
- CSS

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project folder:

```bash
cd user-app
```

3. Install dependencies:

```bash
npm install
```

4. Install Axios:

```bash
npm install axios
```

5. Start the development server:

```bash
npm run dev
```

## Project Structure

```text
src/
│
├── App.jsx
├── UserList.jsx
├── App.css
├── main.jsx
```

## API Used

The application fetches users from:

```text
https://jsonplaceholder.typicode.com/users
```

## React Hooks Used

### useState

Stores the fetched users:

```jsx
const [listUser, setListUser] = useState([]);
```

### useEffect

Performs the API call when the component mounts:

```jsx
useEffect(() => {
  axios
    .get("https://jsonplaceholder.typicode.com/users")
    .then((res) => {
      setListUser(res.data);
    })
    .catch((err) => {
      console.log(err);
    });
}, []);
```

## Rendering Users

The users are displayed dynamically using the `map()` method:

```jsx
{
  listUser.map((user) => (
    <div className="card" key={user.id}>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <p>{user.phone}</p>
    </div>
  ));
}
```


## Author

**Unim**

---

Built with React and Axios 🚀