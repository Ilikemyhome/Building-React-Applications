export default async function UserPage({ params }) {
  const { id } = await params; 

  const user = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  ).then((res) => res.json());

  return (
    <main style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>User Profile</h1>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Company: {user.company?.name}</p>
    </main>
  );
}


export async function generateStaticParams() {
  const users = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  ).then((res) => res.json());

  return users.map((user) => ({
    id: user.id.toString(),
  }));
}