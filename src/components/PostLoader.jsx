import {useState, useEffect} from 'react'
import axios from 'axios'
import {useParams } from 'react-router-dom'
const PostLoader = () => {
const [post, setPost] = useState(null);
const [loading, setLoading] = useState(false)
const [error, setError] = useState("")
const [successmessage, setSuccessMessage] = useState("")
const {postId} = useParams();
useEffect(()=>{
const fetchposts = async() => {
    setLoading(true);
    setError("")
    setSuccessMessage("")
    try{
        if(postId>500){
            setPost(null);
            throw new Error("Post não existe")
        }
const response = await axios.get(
    `https://jsonplaceholder.typicode.com/posts/${postId}`
    );
    setPost(response.data);
    setSuccessMessage("Post carregado com sucesso!")
}catch(error){
    setError("Falha ao carregar o post" + error.message);
 } finally{
    setLoading(false);
}
};
fetchposts();
}, [postId]);
  return (
    <div>
        <h1>Post: {postId}</h1>
        {loading && <p>Carregando...</p>}
        {successmessage && <p style={{ color: "green" }}>{successmessage}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {post && (
            <div>
                <h2>{post.title}</h2>
                <p>{post.body}</p>

            </div>
        ) }
        
     </div>
  );
};
export default PostLoader;