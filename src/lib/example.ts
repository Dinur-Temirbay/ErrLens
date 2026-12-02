export const EXAMPLE = {
	error: `TypeError: Cannot read properties of undefined (reading 'map')
    at UserList (http://localhost:5173/src/UserList.tsx:4:14)
    at renderWithHooks (http://localhost:5173/node_modules/react-dom/cjs/react-dom.development.js:1486:18)`,
	code: `function UserList({ users }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}`,
}
