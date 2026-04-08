const { useState, useEffect, useRef } = React;

// Auto-reply messages for demo
const autoReplies = [
    "That's interesting! Tell me more 🤔",
    "I agree with you! 👍",
    "Haha, that's funny! 😄",
    "Great point!",
    "Thanks for sharing! 🙏",
    "Can you explain more?",
    "Wow, really? That's amazing! ✨"
];

const replyUsers = ['Alice', 'Bob', 'Charlie'];

// Get current time
const getCurrentTime = () => {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    return `${hours}:${minutes} ${ampm}`;
};

// Message Component
function Message({ sender, text, time, type }) {
    return (
        <div className={`message ${type}`}>
            <div className="message-info">
                <span className="sender">{sender}</span>
                <span className="time">{time}</span>
            </div>
            <div className="message-text">{text}</div>
        </div>
    );
}

// Sidebar Component
function Sidebar({ username, setUsername, onlineUsers }) {
    return (
        <div className="sidebar">
            <div className="user-info">
                <div className="avatar">👤</div>
                <input 
                    type="text" 
                    placeholder="Your Name" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
            </div>
            <h3>Online Users</h3>
            <ul className="user-list">
                {onlineUsers.map((user, index) => (
                    <li key={index}>
                        <span className="online-dot"></span> {user}
                    </li>
                ))}
            </ul>
        </div>
    );
}

// Chat Area Component
function ChatArea({ messages, inputValue, setInputValue, sendMessage }) {
    const messagesEndRef = useRef(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    };

    return (
        <div className="chat-area">
            <div className="chat-header">
                <h2>💬 React Chat Room</h2>
                <span className="status">Connected</span>
            </div>

            <div className="messages">
                {messages.map((msg, index) => (
                    <Message 
                        key={index}
                        sender={msg.sender}
                        text={msg.text}
                        time={msg.time}
                        type={msg.type}
                    />
                ))}
                <div ref={messagesEndRef} />
            </div>

            <div className="message-input">
                <input 
                    type="text" 
                    placeholder="Type a message..." 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <button onClick={sendMessage}>Send 📤</button>
            </div>
        </div>
    );
}

// Main App Component
function App() {
    const [username, setUsername] = useState('User');
    const [inputValue, setInputValue] = useState('');
    const [onlineUsers] = useState(['Alice', 'Bob', 'Charlie']);
    const [messages, setMessages] = useState([
        { sender: 'Alice', text: 'Hey everyone! Welcome to the React chat! 👋', time: '10:30 AM', type: 'received' },
        { sender: 'Bob', text: 'Hi Alice! This chat is built with React!', time: '10:31 AM', type: 'received' }
    ]);

    // Send message function
    const sendMessage = () => {
        if (!inputValue.trim()) return;

        const newMessage = {
            sender: username || 'User',
            text: inputValue,
            time: getCurrentTime(),
            type: 'sent'
        };

        setMessages(prev => [...prev, newMessage]);
        setInputValue('');

        // Simulate auto-reply after 1-2 seconds
        setTimeout(() => {
            const randomReply = autoReplies[Math.floor(Math.random() * autoReplies.length)];
            const randomUser = replyUsers[Math.floor(Math.random() * replyUsers.length)];
            
            setMessages(prev => [...prev, {
                sender: randomUser,
                text: randomReply,
                time: getCurrentTime(),
                type: 'received'
            }]);
        }, 1000 + Math.random() * 1000);
    };

    return (
        <div className="chat-container">
            <Sidebar 
                username={username} 
                setUsername={setUsername} 
                onlineUsers={onlineUsers}
            />
            <ChatArea 
                messages={messages}
                inputValue={inputValue}
                setInputValue={setInputValue}
                sendMessage={sendMessage}
            />
        </div>
    );
}

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
