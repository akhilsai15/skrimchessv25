import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Zap, MessageCircle, MessageSquare, Link as LinkIcon, Facebook, Twitter } from 'lucide-react';
import { AvatarWithRing } from './ui';
import { getPostComments, addPostComment, PulseComment } from '../lib/mock/pulseComments';
import { mockUsers } from '../lib/mock/mockData';

const CONNECT_CONTACTS = mockUsers.slice(0, 6).map(u => ({
  username: u.username.replace('@', ''),
  displayName: u.displayName,
  avatar: u.avatar,
}));

export function PulseCommentsSheet({ 
  isOpen, 
  onClose, 
  currentUser,
  postId,
  postCommentCount,
  onCommentAdded
}: { 
  isOpen: boolean, 
  onClose: () => void,
  currentUser: any,
  postId: string,
  postCommentCount: number,
  onCommentAdded: () => void
}) {
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState<PulseComment[]>([]);
  const [replyingTo, setReplyingTo] = useState<{ id: string; handle: string } | null>(null);

  // Load (or generate + persist) the comment list whenever a different post's
  // sheet opens — keeps the list and the header count in sync per-post,
  // instead of one shared hardcoded list reused across every post.
  useEffect(() => {
    if (isOpen && postId) {
      setComments(getPostComments(postId, postCommentCount));
    }
    if (!isOpen) {
      setReplyingTo(null);
      setCommentInput('');
    }
  }, [isOpen, postId, postCommentCount]);

  const handleSend = () => {
    if (!commentInput.trim()) return;

    const newId = `${postId}_${currentUser?.username?.replace('@', '') || 'you'}_${Date.now()}`;

    // Keep threads one level deep: if you're replying to a reply, attach
    // the new comment to that reply's root comment instead of nesting
    // further, so the thread stays flat and easy to scan.
    let rootId = replyingTo?.id;
    if (rootId) {
      const target = comments.find(c => c.id === rootId);
      if (target?.replyToId) rootId = target.replyToId;
    }

    const newComment: PulseComment = {
      id: newId,
      handle: currentUser?.username?.replace('@', '') || 'you',
      text: commentInput.trim(),
      replyToHandle: replyingTo?.handle,
      replyToId: rootId,
      pulses: 0,
      time: "Just now",
      avatar: currentUser?.avatar || "https://i.pravatar.cc/150?u=you"
    };

    setComments(prev => {
      if (prev.some(c => c.id === newId)) return prev;
      return [newComment, ...prev];
    });
    addPostComment(postId, newComment);

    setCommentInput('');
    setReplyingTo(null);
    onCommentAdded();
  };

  const handlePulseComment = (id: string) => {
    setComments(comments.map(c => c.id === id ? { ...c, pulses: c.pulses + 1 } : c));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end"
        >
           <motion.div
             initial={{ y: "100%" }}
             animate={{ y: 0 }}
             exit={{ y: "100%" }}
             transition={{ type: "spring", damping: 25, stiffness: 200 }}
             onClick={(e) => e.stopPropagation()}
             className="bg-[rgba(20,20,20,0.95)] border-t border-white/10 rounded-t-3xl h-[75vh] flex flex-col w-full max-w-2xl mx-auto shadow-2xl relative"
           >
             {/* Header */}
             <div className="p-4 border-b border-white/10 shrink-0 flex items-center justify-between sticky top-0 bg-[rgba(20,20,20,0.95)] z-10 rounded-t-3xl">
               <h3 className="text-lg font-bold text-white pl-4">Comments <span className="text-gray-500 font-normal text-sm ml-1">({postCommentCount})</span></h3>
               <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                 <X className="w-5 h-5 text-gray-400" />
               </button>
             </div>
             
             {/* Comments List */}
             <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {(() => {
                  // Group replies under their root comment (replyToId) so a
                  // reply renders directly beneath the comment it's replying
                  // to, instead of wherever it happens to fall in time order.
                  const topLevel = comments.filter(c => !c.replyToId);
                  const repliesByRoot = new Map<string, PulseComment[]>();
                  comments.forEach(c => {
                    if (c.replyToId) {
                      const list = repliesByRoot.get(c.replyToId) || [];
                      list.push(c);
                      repliesByRoot.set(c.replyToId, list);
                    }
                  });

                  return topLevel.map(c => {
                    const replies = repliesByRoot.get(c.id) || [];
                    return (
                      <div key={c.id}>
                        <CommentRow
                          comment={c}
                          onPulse={() => handlePulseComment(c.id)}
                          onReply={() => setReplyingTo({ id: c.id, handle: c.handle })}
                        />
                        {replies.length > 0 && (
                          <div className="ml-[44px] mt-3 space-y-3 border-l border-white/10 pl-4">
                            {replies.map(r => (
                              <CommentRow
                                key={r.id}
                                comment={r}
                                onPulse={() => handlePulseComment(r.id)}
                                onReply={() => setReplyingTo({ id: c.id, handle: r.handle })}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  });
                })()}
             </div>

             {/* Input Bar */}
             <div className="border-t border-white/10 bg-[#141414] shrink-0 sticky bottom-0">
               <AnimatePresence>
                 {replyingTo && (
                   <motion.div
                     initial={{ height: 0, opacity: 0 }}
                     animate={{ height: 'auto', opacity: 1 }}
                     exit={{ height: 0, opacity: 0 }}
                     className="overflow-hidden"
                   >
                     <div className="flex items-center justify-between px-4 pt-3">
                       <span className="text-xs text-blue-400 font-medium">Replying to @{replyingTo.handle}</span>
                       <button onClick={() => setReplyingTo(null)} className="text-gray-500 hover:text-white p-1">
                         <X className="w-3.5 h-3.5" />
                       </button>
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
               <div className="flex gap-3 items-center p-4">
                 <img src={currentUser?.avatar || "https://i.pravatar.cc/150?u=you"} alt="You" className="w-9 h-9 rounded-full object-cover" />
                 <div className="flex-1 bg-white/5 border border-white/10 rounded-full flex items-center px-4 py-2 focus-within:border-white/30 focus-within:bg-white/10 transition-colors relative">
                    <input 
                      type="text" 
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder={replyingTo ? `Reply to @${replyingTo.handle}...` : "Add a comment..."}
                      autoFocus={!!replyingTo}
                      className="bg-transparent text-sm text-white outline-none w-full pr-10"
                    />
                    <button 
                      onClick={handleSend}
                      disabled={!commentInput.trim()}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 disabled:opacity-50 text-[#B026FF] hover:scale-110 active:scale-95 transition-transform"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                 </div>
               </div>
             </div>
           </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A single comment row — used for both top-level comments and nested replies. */
function CommentRow({
  comment,
  onPulse,
  onReply,
}: {
  comment: PulseComment;
  onPulse: () => void;
  onReply: () => void;
}) {
  return (
    <div className="flex gap-3">
      <AvatarWithRing src={comment.avatar} size="sm" isStory={false} />
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-white">@{comment.handle}</span>
          <span className="text-xs text-gray-500">{comment.time}</span>
        </div>
        {comment.replyToHandle && (
          <div className="flex items-center gap-1 mt-1 mb-1">
            <MessageCircle className="w-3 h-3 text-blue-400" />
            <span className="text-xs text-blue-400 font-medium">Replying to @{comment.replyToHandle}</span>
          </div>
        )}
        <p className="text-sm text-gray-200 mt-0.5">{comment.text}</p>
        <div className="flex gap-4 mt-2">
          <button className="flex items-center gap-1 group" onClick={onPulse}>
            <Zap className="w-4 h-4 text-gray-400 group-hover:text-[#B026FF] group-active:scale-125 transition-transform" />
            <span className="text-xs text-gray-400 font-medium">{comment.pulses}</span>
          </button>
          <button className="flex items-center gap-1 group" onClick={onReply}>
            <MessageCircle className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
            <span className="text-xs text-gray-400 font-medium">Reply</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function PulseShareSheet({
  isOpen,
  onClose,
  post,
  currentUser,
  onShareComplete
}: {
  isOpen: boolean,
  onClose: () => void,
  post: any,
  currentUser: any,
  onShareComplete: (type: string, message: string) => void
}) {
  const [view, setView] = useState<'main' | 'connect' | 'more'>('main');
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) setSelectedContacts([]);
  }, [isOpen]);

  const close = (msg?: string) => {
    if (msg) onShareComplete('share', msg);
    setTimeout(onClose, 200);
    setTimeout(() => { setView('main'); setSelectedContacts([]); }, 500);
  };

  const handleShareAsSpark = () => {
    if (!post) return;
    try {
      const stored: any[] = JSON.parse(localStorage.getItem('skrimchat_sparks') || '[]');
      const sparkId = `postspark_${post.id}`;
      const alreadyShared = stored.some(s => s.id === sparkId);
      if (!alreadyShared) {
        const thumbnail = post.image || post.images?.[0] || null;
        const repost = {
          id: sparkId,
          user: currentUser,
          isOwn: true,
          isRepost: true,
          repostedFrom: post.handle,
          createdAt: Date.now(),
          expiresAt: Date.now() + 24 * 60 * 60 * 1000,
          hasViewed: false,
          views: 0,
          energy: 'COLD',
          reactions: { pulse: 0, blaze: 0, vibe: 0 },
          type: thumbnail ? 'image' : 'text',
          image: thumbnail,
          caption: post.caption || post.text || '',
          sourcePostId: post.id,
        };
        stored.unshift(repost);
        localStorage.setItem('skrimchat_sparks', JSON.stringify(stored));
        window.dispatchEvent(new CustomEvent('skrimchat_spark_reposted', { detail: repost }));
        close("✅ Added to your Spark! It's live on your profile.");
      } else {
        close('Already added to your Spark!');
      }
    } catch (e) {
      close('✅ Added to your Spark!');
    }
  };

  const toggleContact = (username: string) => {
    setSelectedContacts(prev => prev.includes(username) ? prev.filter(u => u !== username) : [...prev, username]);
  };

  const handleSendToConnect = () => {
    if (!post || selectedContacts.length === 0) return;
    try {
      const customChats = JSON.parse(localStorage.getItem('skrimchat_custom_chats') || '{}');
      const thumbnail = post.image || post.images?.[0] || null;

      selectedContacts.forEach(username => {
        const message = {
          id: `postshare_${post.id}_${Date.now()}_${username}`,
          sender: 'me',
          type: 'post_share',
          postId: post.id,
          postThumbnail: thumbnail,
          postCaption: post.caption || post.text || '',
          postUser: { user: post.user, handle: post.handle, avatar: post.avatar },
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: 'sent',
          timestamp: Date.now(),
        };
        if (!customChats[username]) customChats[username] = [];
        customChats[username].push(message);
      });

      localStorage.setItem('skrimchat_custom_chats', JSON.stringify(customChats));
      window.dispatchEvent(new CustomEvent('skrimchat_post_shared', { detail: { usernames: selectedContacts } }));

      const label = selectedContacts.length === 1 ? `@${selectedContacts[0]}` : `${selectedContacts.length} people`;
      close(`💬 Sent to ${label}!`);
    } catch (e) {
      close('💬 Sent!');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           onClick={onClose}
           className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end"
        >
           <motion.div
             initial={{ y: "100%" }}
             animate={{ y: 0 }}
             exit={{ y: "100%" }}
             transition={{ type: "spring", damping: 25, stiffness: 200 }}
             onClick={(e) => e.stopPropagation()}
             className="bg-[rgba(20,20,20,0.95)] border-t border-white/10 rounded-t-3xl flex flex-col w-full max-w-2xl mx-auto shadow-2xl relative pb-8"
           >
             {/* Header */}
             <div className="p-4 border-b border-white/10 shrink-0 flex items-center justify-between sticky top-0">
               <h3 className="text-lg font-bold text-white pl-4 flex items-center gap-2">
                 {view !== 'main' && (
                    <button onClick={() => setView('main')} className="mr-2 p-1 hover:bg-white/10 rounded-full transition-colors text-white">
                      ←
                    </button>
                 )}
                 {view === 'main' && 'Share Post ⚡'}
                 {view === 'connect' && 'Send in Connect 💬'}
                 {view === 'more' && 'More Platforms ⋯'}
               </h3>
               <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
                 <X className="w-5 h-5 text-gray-400" />
               </button>
             </div>

             {/* Content */}
             <div className="p-4 overflow-y-auto max-h-[60vh] no-scrollbar">
                {view === 'main' && (
                  <div className="flex flex-col gap-2">
                    <button onClick={handleShareAsSpark} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                      <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 group-hover:scale-110 transition-transform">
                        <span>✨</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">Share as Spark Story</div>
                        <div className="text-xs text-gray-400 mt-0.5">Post card to your Sparks</div>
                      </div>
                    </button>
                    
                    <button onClick={() => setView('connect')} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                      <div className="w-12 h-12 rounded-full bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] group-hover:scale-110 transition-transform">
                        <MessageSquare className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="text-white font-semibold">Send in Connect</div>
                        <div className="text-xs text-gray-400 mt-0.5">Share privately in chat</div>
                      </div>
                    </button>

                    <button onClick={() => setView('more')} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <span>⋯</span>
                      </div>
                      <div>
                        <div className="text-white font-semibold">More Platforms</div>
                        <div className="text-xs text-gray-400 mt-0.5">Arattai, WhatsApp & more</div>
                      </div>
                    </button>
                  </div>
                )}

                {view === 'connect' && (
                  <div className="flex flex-col gap-2">
                     {CONNECT_CONTACTS.map((u) => {
                       const isSelected = selectedContacts.includes(u.username);
                       return (
                         <button
                           key={u.username}
                           onClick={() => toggleContact(u.username)}
                           className={`flex items-center gap-4 p-3 rounded-2xl transition-colors text-left group ${isSelected ? 'bg-[#00F0FF]/10 border border-[#00F0FF]/40' : 'hover:bg-white/10 border border-transparent'}`}
                         >
                           <AvatarWithRing src={u.avatar} size="md" />
                           <div className="flex flex-col">
                             <span className="text-white font-semibold">{u.displayName}</span>
                             <span className="text-xs text-gray-500">{u.username}</span>
                           </div>
                           <div className={`ml-auto w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-[#00F0FF] border-[#00F0FF]' : 'border-white/20'}`}>
                             {isSelected && <span className="text-black text-xs font-bold">✓</span>}
                           </div>
                         </button>
                       );
                     })}
                  </div>
                )}

                {view === 'more' && (
                  <div className="grid grid-cols-4 gap-4 pt-2">
                    <button onClick={() => close('Shared to Arattai!')} className="flex flex-col items-center gap-2 group">
                      <div className="w-14 h-14 rounded-full bg-[#202020] border border-[#ff6b00]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <span className="text-2xl">🇮🇳</span>
                      </div>
                      <span className="text-xs text-gray-300 font-medium">Arattai</span>
                    </button>
                    <button onClick={() => window.open('https://wa.me/', '_blank')} className="flex flex-col items-center gap-2 group">
                      <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <MessageSquare className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-300 font-medium">WhatsApp</span>
                    </button>
                    <button onClick={() => window.open('https://twitter.com/intent/tweet', '_blank')} className="flex flex-col items-center gap-2 group">
                      <div className="w-14 h-14 rounded-full bg-[#1DA1F2] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Twitter className="w-6 h-6 text-white text-xl fill-current" />
                      </div>
                      <span className="text-xs text-gray-300 font-medium">X</span>
                    </button>
                    <button onClick={() => window.open('https://facebook.com', '_blank')} className="flex flex-col items-center gap-2 group">
                      <div className="w-14 h-14 rounded-full bg-[#1877F2] flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Facebook className="w-6 h-6 text-white fill-current" />
                      </div>
                      <span className="text-xs text-gray-300 font-medium">Facebook</span>
                    </button>
                    <button onClick={() => { navigator.clipboard.writeText(window.location.href); close('Link copied to clipboard! 📋'); }} className="flex flex-col items-center gap-2 group">
                      <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <LinkIcon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-xs text-gray-300 font-medium">Copy Link</span>
                    </button>
                  </div>
                )}
             </div>

             {view === 'connect' && selectedContacts.length > 0 && (
               <div className="p-4 pt-3 border-t border-white/10 shrink-0">
                 <button
                   onClick={handleSendToConnect}
                   className="w-full py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-[#00F0FF] to-[#00B8CC] text-black flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-[0_4px_20px_rgba(0,240,255,0.3)]"
                 >
                   <Send className="w-4 h-4" /> Send to {selectedContacts.length} {selectedContacts.length === 1 ? 'person' : 'people'}
                 </button>
               </div>
             )}
           </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
