// import { useState, useEffect } from "react";

// export default function useApi(url, delay = 0) {
//   const [posts, setPost] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError(null);
//       const response = await fetch(url);
//       if (!response.ok) {
//         throw new Error("Response was not okay");
//       }
//       const data = await response.json();
//       setPost(data);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       fetchData();
//     }, delay);

//     return () => clearTimeout(timer);
//   }, []);

//   return { data: posts, loading, error, refetch: fetchData };
// }

//  const {
//     data: posts, // 👈 now this works
//     error,
//     loading,
//     refetch,
//   } = useApi("https://jsonplaceholder.typicode.com/posts", 2000);

//   if (loading) {
//     return <p>Loading...</p>; // 👈 only this shows while loading
//   }

//   if (error) {
//     return <p style={{ color: "red" }}>❌ Error: {error}</p>;
//   }

//   return (
//     <>
//       {posts?.length > 0 && (
//         <>
//           <h2>Post</h2>
//           <ul>
//             {posts.map((post) => (
//               <li key={post.id}>
//                 <strong>{post.title}</strong>
//                 <p>{post.body}</p>
//               </li>
//             ))}
//           </ul>
//         </>
//       )}
//     </>
//   );
