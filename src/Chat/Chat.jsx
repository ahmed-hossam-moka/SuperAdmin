import { useState, useEffect, useRef} from "react";
import Input from "./Input";
import Button from "./Button";
import axios from "axios";
import { getAuth } from "../helper/index";
import Decode_Token from '../utils/index';
import MessageStatus from "./Status";
import * as signalR from "@microsoft/signalr";
import TextSpinner from "../Components/Spinner/Spinner";
import toast, { Toaster } from "react-hot-toast";
import {API_URL} from "../Constants/index"



const ResponsiveChatApp = () => {
  const token = getAuth();
  const [chatID, setChatID] = useState(0);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false)
  const userData = Decode_Token(token);
  const [pageState,setPageState]=useState(0);
  const [chat, setChat] = useState({ results: [], err: null });
  const [connection, setConnection] = useState(null);
  const [message, setMessage] = useState("");
  const [selectedChat, setSelectedChat] = useState(null);
  const [users,setUsers]=useState([])
  const messagesEndRef = useRef(null);
  const messageIds = useRef(new Set());
  const [state,setState]=useState(false);
  // const[state,setState]=useState(false);

  useEffect(() => {
    const newConnection = new signalR.HubConnectionBuilder()
      .withUrl("http://localhost:5177/chathub")
      .withAutomaticReconnect()
      .build();
    setConnection(newConnection);
  }, []);

  const updateChatAndSort = (chatId, newMessage, newTime, status) => {
    setChat((prev) => {
      const updatedResults = prev.results.map((chat) => {
        if (chat.conversationId === chatId) {
          const validTime = new Date(newTime);
          let formattedTime = isNaN(validTime.getTime()) ? new Date().toISOString() : validTime.toISOString();
          const test=new Date(formattedTime)
          test.setHours(test.getHours()-3)
          formattedTime=test.toISOString();
          
          return {
            ...chat,
            lastMessage: newMessage,
            lastMessageTime: formattedTime,
            state: status,
          };
        }
        return chat;
      });
      updatedResults.sort((a, b) => {
        const aTime = new Date(a.lastMessageTime).getTime();
        const bTime = new Date(b.lastMessageTime).getTime();
        return bTime - aTime;
      });
      return { ...prev, results: updatedResults };
    });
  };
  
  
  
  useEffect(() => {
    if (connection) {
      connection
        .start()
        .then(() => {
        })
        .catch((err) => console.error("Connection failed: ", err));
    }
    
  }, [connection]);
  useEffect(()=> {
    if (connection) {
          connection.invoke("RegisterUser", userData.sub)
          .then(()=>{
          }).catch(err => console.log(err)
          );
          
    }
  })

  useEffect(() => {
    if (!connection || !chatID) return;
    const handleReceiveMessage = async(user) => {
      if (user.conversationId === chatID) {
        const isOnline=await connection.invoke("IsUserOnline", selectedChat.id)
        if (isOnline) {
          markMessageAsDelivered(user.id);
        }
        else{
          // setState(false);
          setMessages((prev) => [...prev, { ...user, sentAt: user.sentAt, coming: true }]);
        }
      }
      
      updateChatAndSort(user.conversationId, user.content, getExactTime2(user.sentAt),user.status);
    };
    connection.on("ReceiveMessage", handleReceiveMessage);
    connection.on("MessageDelivered", (message) => {
      if (!messageIds.current.has(message.id)) {
        messageIds.current.add(message.id);
        setMessages((prev) => [...prev, { ...message, sentAt: message.sentAt, coming: true , status:2 }]);
        updateChatAndSort(message.conversationId, message.content, getExactTime2(message.sentAt),message.status);
      }
        
      
    });
    connection.on("MessageAllDelivered", (message)=>{
      setMessages(prev =>
        prev.map(msg => ({
          ...msg,
          status: 2,
        }))
      );
      
      setChat(prevChat => ({
        ...prevChat,
        results: prevChat.results.map(c =>
          c.conversationId === message.conversationId ? { ...c, status: 2 } : c
        )
      }));
    })
  
    return () => {
      connection.off("ReceiveMessage", handleReceiveMessage);
    };
  }, [connection, chatID]);

  
  
  const getUsers=async() => {
    try {
      setLoading(true);
      const res=await axios.get(`http://localhost:5177/api/Chat/users?userId=${userData.sub}`)
      console.log(res.data.data);
      setUsers(res.data.data);
      setShowPeopleList(true);
      setLoading(false);
    } catch (error) {
      setLoading(false)
      console.log(error);
      
    }
  }
  useEffect(() => {
    if (!selectedChat || !connection) return;
  
    const handler = (changedUserId, status) => {
      if (changedUserId === selectedChat.id) {
        if(status === "Online")
        {
          markAllMessageAsDelivered(selectedChat.conversationId,selectedChat.id)
        }
        updateUserState(selectedChat.conversationId,status)
      }
    };
  
    connection.on("UserStatusChanged", handler);
    return () => {
      connection.off("UserStatusChanged", handler);
    };
  }, [selectedChat, connection]);

  const sendMessage = async (conversationId, senderId, content) => {
    if (connection && message) {
      await connection.invoke("SendMessage", conversationId, senderId, content);
      const now=new Date()
      now.setHours(now.getHours() - 3);
      updateChatAndSort(conversationId,content,now.toString());
      setMessage("");
    }
  };
  
  const getMessages = async (id) => {
    try {
      setChatID(id);
      const res = await axios.get(`http://localhost:5177/api/Chat/messages/${id}`);
      let ress = [];
      ress = [...res.data];
      setMessages(ress);
    } catch (error) {
      console.log(error);
    }
  };

  const markMessageAsDelivered = async (messageId) => {
    try {
      await connection.invoke("MarkAsDelivered", messageId);
    } catch (err) {
      console.error("Error marking message as delivered:", err);
    }
  };
  const markAllMessageAsDelivered = async (convId,id) => {
    try {
      await connection.invoke("MarkAllAsDelivered", convId, id);
    } catch (err) {
      console.error("Error marking message as delivered:", err);
    }
  };
  useEffect(() => {
    setLoading(true)
    axios
      .get(`http://localhost:5177/api/Chat/chatted-users?user1Id=${userData.sub}`)
      .then((res) => {
        setLoading(false)
        setChat({ ...chat, results: res.data });
      })
      .catch((err) =>{
        setLoading(false)
         console.log(err)
      }
    );
  }, [pageState]);

  const [showPeopleList, setShowPeopleList] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isMobile && selectedChat) {
        connection.invoke("LeaveConversationView", selectedChat.id, userData)
        .then(() => {
          setMessages([])
          setSelectedChat(null);
        }).catch(err => console.log(err)
        )
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobile, selectedChat]);

  const updateUserState = (idToUpdate,status) => {
    setState(true);
    setChat((prev) => {
      const updatedResults = prev.results.map((chat) => {
        if (chat.conversationId === idToUpdate) {
         setSelectedChat({
          ...chat,
         status:status
        })
          return {
            ...chat,
           status:status
          };
        }
        else{
          return {
            ...chat,
           status:status
          };
        }
      });
      return { ...prev, results: updatedResults };
    })
  };
  
  const handleSelectChat = async (chatId) => {
    if (connection) {
      // Leave old chat
      if (selectedChat) {
        await connection.invoke("LeaveConversationView", chatId, userData.sub);
      }
        
      // Join new chat
      await connection.invoke("JoinConversationView", chatId, userData.sub); // set new chat in state
    }
  };
  
  const handleChat=async(id,chat) => {
    try {
      if(connection)
      {
        
        const isOnline=await connection.invoke("IsUserOnline", chat.id)
        if(isOnline)
        {
          updateUserState(id)
        }
        
      }
    } catch (error) {
      console.log(error);
      
    }
    finally{
      setSelectedChat(chat)
      handleSelectChat(id);
      getMessages(id,chat);
    }
  }
  
  function formatMessageTime(input) {
    const messageDate = new Date(input);
    const now = new Date();
      messageDate.setHours(messageDate.getHours() + 3);

    const isSameDay = (d1, d2) =>
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate();

    const isYesterday = (d1, d2) => {
      const yesterday = new Date(d2);
      yesterday.setDate(d2.getDate() - 1);
      return isSameDay(d1, yesterday);
    };

    if (isSameDay(messageDate, now)) {
      return messageDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } else if (isYesterday(messageDate, now)) {
      return "Yesterday";
    } else {
      return input;
    }
  }

  function getExactTime(timestamp) {
      try {
        
        const date = new Date(timestamp);
        date.setHours(date.getHours() + 3);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      } catch (error) {
        console.log(error);
        
        return timestamp;
      }
    }
  function getExactTime2(timestamp) {
      try {
        
      const date = new Date(timestamp);
      return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      });
      } catch (error) {
        console.log(error);
        
        return timestamp;
      }
    }
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    }
  }, [messages]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && message.trim()) {
      e.preventDefault();
      sendMessage(chatID, userData.sub, message);
    }
  };

 const AddChat=async(id) => {
   try {
    setLoading(true);
    await axios.post(`http://localhost:5177/api/Chat/conversation?user1Id=${userData.sub}&user2Id=${id}`)
    setPageState(pageState+1)
    setShowPeopleList(false)
    setLoading(false);
    toast.success("Coverstation Created Successfully",{
      position:"top-center",
      style:{backgroundColor:'green', color:'white'},
      duration:4000
    })
   } catch (err) {
    setLoading(false)
    console.log(err);
    setPageState(pageState+1)
    setShowPeopleList(false)
    setLoading(false);
    toast.success("Coverstation Created Successfully",{
      position:"top-center",
      style:{backgroundColor:'green', color:'white'},
      duration:4000
    })
    
   }
 }
   

  return (
    <div className={`h-[85vh] bg-[#f0f0f0] ${userData.UserType === '3' ? "h-screen" : null}`}>
        {loading && <TextSpinner/>}
      <div className="flex h-full ">
        {(!isMobile || selectedChat === null) && (
          <div className="w-full md:w-full sm:max-w-sm bg-white border-r border-[#ccc] flex flex-col">
            <div className="px-4 py-4 text-xl font-bold text-[#03045E] border-b border-[#ccc]">
              Chats
            </div>
            <div className="flex-1 overflow-y-auto">
              {chat.results.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => handleChat(chat.conversationId, chat)}
                  className={`flex items-center gap-3 px-4 py-3 cursor-pointer border-b-1 border-b-gray-200 hover:bg-[#f1f1f1] transition-all duration-300 ease-in-out  ${
                    selectedChat?.id === chat.id && !isMobile ? "bg-[#e0f2ff]" : ""
                  }`}
                >
                  <img
                    src={chat.imageUrl?API_URL+'/'+chat.imageUrl:'/blank-profile-picture-973460_1920.png'}
                    alt={chat.fullName}
                    className="rounded-full w-10 h-10 object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex w-full items-center justify-between">
                      <div className="font-semibold text-[#111]">{chat.fullName}</div>
                      {chat.lastMessage && (
                        <div className="text-sm text-[#707070] truncate">
                        {formatMessageTime(chat.lastMessageTime)}
                      </div>
                      )}
                    </div>
                    {chat.lastMessage? <div className="text-sm text-[#707070] truncate">
                      {chat.senderId !== userData.sub ? null :<MessageStatus status={chat.state} />}
                      <span className="ml-1">{chat.lastMessage}</span>
                    </div> : null}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {(!isMobile || selectedChat) && (
          <div
            className={`flex flex-col bg-[#f0f0f0] ${isMobile ? "w-full" : "flex-1"}`}
            style={
              selectedChat && {
                background: `linear-gradient(rgba(0, 0, 0, 0.1)), url("/8c98994518b575bfd8c949e91d20548b.jpg")`,
              }
            }
          >
            { selectedChat && (
              <div className="p-3 flex items-center gap-3 bg-gray-100 border-t-2 border-t-gray-200 border-[#ccc]">
                 <div className="flex space-x-3">
                 <button
              onClick={() => {
                setSelectedChat(null);
                setMessages([]);
              }}
              className="text-[#03045E] font-extrabold text-xl"
            >
              ←
          </button>
                <img
                  src={selectedChat.imageUrl?API_URL+'/'+selectedChat.imageUrl:'/blank-profile-picture-973460_1920.png'}
                  alt={selectedChat.fullName}
                  className="w-10 h-10 rounded-full object-cover"
                />
                 </div>
                <div>
                  <div className="font-semibold text-[#03045E]">{selectedChat.fullName}</div>
                  <div className=" text-gray-400">{!state ? "Offline" : selectedChat.status }</div>
                </div>
              </div>
            )}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-2">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl w-fit break-words shadow-sm ${
                    msg.senderId === userData.sub
                      ? "bg-[#03045E] text-white self-end ml-auto"
                      : "bg-white text-[#333] self-start mr-auto"
                  }`}
                >
                  <div className="flex justify-between items-baseline">
                    <div>{msg.content}</div>
                    <div className=" text-[10px] flex items-center text-gray-300 ml-2 text-right">
                      {msg.coming? getExactTime2(msg.sentAt) : getExactTime(msg.sentAt)}{" "}
                      <p className="text-[15px] ml-1">
                        {msg.senderId === userData.sub &&
                          <MessageStatus status={msg.status}/>}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef}></div>
              {!selectedChat && (
                <div className="h-full flex items-center justify-center text-[#707070] text-sm">
                  Select a chat to start messaging
                </div>
              )}
            </div>

            {selectedChat && (
              <div className="p-4 border-t border-[#ccc] bg-white flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)
                    
                  }
                  onKeyDown={handleKeyDown}
                />
                <Button  onClick={() => sendMessage(chatID, userData.sub, message)}>
                  Send
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      {!selectedChat && (
        <>
          <button
            onClick={getUsers}
            className="fixed bottom-6 right-6 bg-[#03045E] [@media_(width<=1180px)]:bottom-11 [@media_(width<=778px)]:bottom-18 hover:bg-[#4e4f7d] w-15 h-15 cursor-pointer text-white p-4 rounded-full shadow-lg text-2xl"
          >
            +
          </button>

          {showPeopleList && (
            <div className="fixed inset-0 backdrop-blur-xs bg-opacity-30 flex justify-center items-center z-50">
              <div className="bg-white rounded-lg p-4 w-80 max-h-[60vh] overflow-y-auto shadow-md">
                <div className="text-lg font-semibold mb-3 text-[#03045E]">Start New Chat</div>
                {users.map((person) => (
                  <div
                    key={person.id}
                    onClick={() => AddChat(person.id)}
                    className="flex items-center gap-3 p-2 cursor-pointer hover:bg-[#f1f1f1] rounded"
                  >
                    <img
                      src={person.imageUrl?API_URL+'/'+person.imageUrl:'/blank-profile-picture-973460_1920.png'}
                      alt={person.fullName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="text-[#111] font-medium">{person.fullName}</div>
                  </div>
                ))}
               <div className="flex justify-center mt-3">
               <button
                  onClick={() => setShowPeopleList(false)}
                  className="p-2 text-white bg-gray-600 cursor-pointer hover:bg-gray-500 rounded-md"
                >
                  Cancel
                </button>
               </div>
              </div>
            </div>
          )}
        </>
      )}
      <Toaster/>
    </div>
  );
};

export default ResponsiveChatApp;
