import React, { useEffect, useState } from "react";

const API =
"https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/notifications";

function Notifications(){

  const [messages,setMessages] = useState([]);

  const fetchNotifications = async () => {

    try{

      const res = await fetch(API);

      const data = await res.json();

      if(Array.isArray(data)){
        setMessages(data);
      }

    }catch(error){

      console.error(error);

    }

  };

  useEffect(()=>{

    fetchNotifications();

    const interval = setInterval(()=>{

      fetchNotifications();

    },5000);

    return ()=>clearInterval(interval);

  },[]);

  return(

    <div className="card">

      <h3>Notifications</h3>

      {messages.length > 0 ? (

        messages.map((msg,index)=>(

          <div
            key={index}
            style={{
              padding:"10px",
              background:"#e0f2fe",
              borderRadius:"8px",
              marginBottom:"8px"
            }}
          >
            {msg.message}
          </div>

        ))

      ) : (

        <p>No notifications</p>

      )}

    </div>

  );

}

export default Notifications;