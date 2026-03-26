import { useEffect, useState } from "react"

function Body(){
    const[Profile,setProfile] = useState([]);
    const[noProfile,setnoProfile] = useState("");
    const [name, setName] = useState("");


    async function getFName(fname) {
        if (!fname) return;
        try{
            const response = await fetch(`https://api.github.com/users/${fname}`);
            const data = await response.json();

            if(response.ok){
                setProfile([data]);
            }
            else{
                setProfile([]);
                alert("User Not found");
            }
        }catch(err){
            console.log(err);
        }
    }

    async function getProfile(count) {
        if(!count) return;
        try {
            const random = Math.floor(Math.random()*1000+1);
            const response = await fetch(`https://api.github.com/users?since=${random}&per_page=${count}`);
            const data = await response.json();

            if(response.ok){
                setProfile(data);
            }
        } catch (error) {
            console.log(error)
        }
    }

    
    useEffect(()=>{
        getProfile(8)
    },[])


    return(
        <>
        <div className="search">

        <div className="name">
        <input type="text"
         placeholder="Enter Name" 
          value={name}
        onChange={(e)=> setName(e.target.value)} ></input>
        <button onClick={()=> getFName(name)}>Search Name</button>
        </div>

        <div className="number">
        <input type="number" 
        placeholder="Number of Profiles"
        value={noProfile} 
        onChange={(e)=> setnoProfile((e.target.value))} ></input>
        <button onClick={()=>getProfile(Number(noProfile))}>Search Number</button>
            </div>
        </div>

        <div className="Profile">
        {
            Profile.map((value)=>{
                return (
                    <div key={value.id} className="card">
                        <img src={value.avatar_url} alt={value.login} ></img>
                        <h2> {value.login} </h2>
                        <a href={value.html_url} target="_blank">Link</a>
                    </div>
                )
            })
        }
        </div>
        </>
    )
}

export default Body
