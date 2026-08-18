import { useParams, useNavigate, Link } from 'react-router-dom';
import EmailDetail from '../components/EmailDetail';

export default function EmailView() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ width: '100%', maxWidth: '960px' }}>
      <Link to="/inbox" className="back-btn">
        ← Back to Inbox
      </Link>
      <EmailDetail emailId={id} onDeleted={() => navigate('/inbox')} />
    </div>
  );
}
// import { useState, useEffect } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import api from '../api/axios';
// import { useAuth } from '../context/AuthContext';
// import { useToast } from '../context/ToastContext';

// export default function EmailView() {
//   const { id } = useParams();
//   const { user } = useAuth();
//   const { showToast } = useToast();
//   const [email, setEmail] = useState(null);
//   const [thread, setThread] = useState([]);
//   const [replyBody, setReplyBody] = useState('');
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const loadData = () => {
//     api.get(`/emails/${id}`).then(res => setEmail(res.data.email)).catch(err => setError(err.response?.data?.error || 'Could not load email.'));
//     api.get(`/emails/${id}/thread`).then(res => setThread(res.data.thread)).catch(() => {});
//   };

//   useEffect(() => { loadData(); }, [id]);

//   const handleDelete = async () => { await api.delete(`/emails/${id}`); showToast('Email deleted.'); navigate('/inbox'); };
//   const handleRecall = async () => { await api.patch(`/emails/${id}/recall`); showToast('Email recalled.'); navigate('/sent'); };

//   const handleReply = async (e) => {
//     e.preventDefault();
//     await api.post(`/emails/${id}/reply`, { body: replyBody });
//     setReplyBody('');
//     showToast('Reply sent.');
//     loadData();
//   };

//   if (error) return <p className="error-text">{error}</p>;
//   if (!email) return <p>Loading...</p>;

//   return (
//     <div>
//       <div className="email-detail" style={{marginBottom: '20px'}}>
//         <h2>{email.subject}</h2>
//         <p className="email-detail-meta mono">From: {email.sender_name} ({email.sender_email})</p>
//         <p className="email-detail-meta mono">To: {email.receiver_name} ({email.receiver_email})</p>
//         {email.summary && <p className="email-detail-summary">{email.summary}</p>}
//         <div className="email-detail-actions">
//           <button className="btn-danger" onClick={handleDelete}>Delete</button>
//           <button className="btn-secondary" onClick={handleRecall}>Recall</button>
//           <Link to={`/emails/${id}/report`} className="btn-secondary" style={{textDecoration: 'none'}}>Report</Link>
//         </div>
//       </div>

//       <div className="thread-container">
//         {thread.map(msg => (
//           <div key={msg.id} className={`thread-bubble ${msg.sender_id === user.id ? 'mine' : 'theirs'}`}>
//             <div className="thread-sender mono">{msg.sender_name}</div>
//             <div>{msg.body}</div>
//           </div>
//         ))}
//       </div>

//       <form onSubmit={handleReply} className="reply-box">
//         <input placeholder="Type a reply..." value={replyBody} onChange={e => setReplyBody(e.target.value)} required />
//         <button type="submit" className="btn-primary" style={{marginTop: 0}}>Reply</button>
//       </form>
//     </div>
//   );
// }