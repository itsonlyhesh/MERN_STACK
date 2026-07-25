import React , {useState} from "react";
function DB_connect(){
 const [FormData,setFormData]=useState({
    name:'',
    email:'',
    message:''

 });
 const[status,setStatus]=useState({
    type:'',
    msg:''
 })
 const[loading,setLoading]=useState(false);
 const handleInputData=(e)=>{
  const {name,value}=e.target;
  setFormData(
    prev=>({
        ...prev,
        [name]:value
    })
  );

 };
 const handleSubmit=async(e)=>{
    e.preventDefault();
    setLoading(true);
    setStatus({
        type:'',
        msg:''
    });

    const endpoint = 'http://localhost:5000/api/contacts';

    try{
        const response=await fetch(endpoint,{ 
            method:'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(FormData)
        });
        const result=await response.json();
        if(response.ok){
            setStatus({type:"success",msg:"Form submitted Successfully"})
            setFormData({name:'',email:'',message:''});
        }
        else{
            setStatus({type:"failure",msg:"Submission failed"})
        }
    }
    catch(error){
        setStatus({type:'error',msg:"Could not connect to server"})
    }
    finally{
        setLoading(false);
    }
 }
  return(
        <>
      <center><div className="form">
            <h1> Send Message</h1>
            <form onSubmit={handleSubmit}>
            <label id="label_color"><b>Name:</b></label>
            <input id="box"
            type="text" 
            name="name" 
            value={FormData.name} 
            onChange={handleInputData}
            placeholder="Enter ur Name"
            required
            />
            <br/>
         <label id="label_color"><b>Email:</b></label>
            <input id="box"
            type="text" 
            name="email" 
            value={FormData.email} 
            onChange={handleInputData}
            placeholder="Enter ur Email"
            required
            />
            <br/>
            <label id="label_color"><b>Message:</b></label>
            <input id="box"
            type="text" 
            name="message" 
            value={FormData.message}
            onChange={handleInputData}
            placeholder="Enter ur Msg"
            required
            />
            <br/>
            <button id="btn" type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit'}
            </button>
            {status.msg && (
                <p style={{
                    color: status.type === 'success' ? 'green' : status.type === 'failure' ? 'orange' : 'red',
                    marginTop: '10px'
                }}>
                    {status.msg}
                </p>
            )}
            </form>
        </div>
        </center>
        </>
    )
}
export default DB_connect