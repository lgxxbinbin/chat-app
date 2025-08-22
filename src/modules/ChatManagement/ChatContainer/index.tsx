import { useEffect, useState } from 'react';
import ChatSidebar from '../Sidebar';
import ChatArea from '../ChatArea';
import { useMutation, useQuery } from '@apollo/client';
import { FETCH_LATEST_MESSAGES, FETCH_MORE_MESSAGES, POST_MESSAGE } from '@/graphql/queries';
import {
  channels,
  mappingToChannelId,
  type ChannelName,
  type ChatMessage,
  type Message,
} from '@/model';
import { generateMessageId } from '@/utils';
import { users } from '@/mocks/chatMock';

const ChatContainer = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [selectedChannel, setSelectedChannel] = useState<ChannelName>(channels[0]);
  const [input, setInput] = useState('');
  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);

  const [showLoadOldBtn, setShowLoadOldBtn] = useState(false);
  const [showLoadNewBtn, setShowLoadNewBtn] = useState(false);

  const channelId = mappingToChannelId[selectedChannel];

  const { data, fetchMore } = useQuery(FETCH_LATEST_MESSAGES, {
    variables: { channelId },
  });

  const [postMessage] = useMutation(POST_MESSAGE);

  const handleFetchMore = async (messageId: string, old: boolean) => {
    try {
      const result = await fetchMore({
        variables: {
          channelId,
          messageId,
          old,
        },
        query: FETCH_MORE_MESSAGES,
      });

      if (result.data?.fetchMoreMessages) {
        const newMessages: ChatMessage[] = result.data.fetchMoreMessages.map((msg: Message) => ({
          messageId: msg.messageId,
          text: msg.text,
          datetime: msg.datetime,
          time: new Date(msg.datetime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          userId: msg.userId,
        }));

        setCurrentMessages((prevMessages) => {
          const allMessages = old
            ? [...newMessages, ...prevMessages]
            : [...prevMessages, ...newMessages];

          return allMessages.sort(
            (a: ChatMessage, b: ChatMessage) =>
              new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
          );
        });
      }
    } catch (error) {
      console.error('Error fetching more messages:', error);
    }
  };

  useEffect(() => {
    if (data?.fetchLatestMessages) {
      const messages: ChatMessage[] = data.fetchLatestMessages
        .map((msg: Message) => ({
          messageId: msg.messageId,
          text: msg.text,
          datetime: msg.datetime,
          time: new Date(msg.datetime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          userId: msg.userId,
        }))
        .sort(
          (a: ChatMessage, b: ChatMessage) =>
            new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
        );
      setCurrentMessages(messages);
    }
  }, [data?.fetchLatestMessages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const now = new Date();
    const newMessage: ChatMessage = {
      messageId: generateMessageId(),
      text: input,
      datetime: now.toISOString(),
      time: now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      userId: selectedUser.userId,
    };

    try {
      await postMessage({
        variables: {
          channelId,
          text: input,
          userId: selectedUser.userId,
        },
      });

      setCurrentMessages((prevMessages) => [...prevMessages, { ...newMessage, status: 'sent' }]);
    } catch (error) {
      console.error('Failed to send message:', error);
      setCurrentMessages((prevMessages) => [...prevMessages, { ...newMessage, status: 'error' }]);
    } finally {
      setInput('');
    }
  };

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col ">
      <div className="flex flex-col mb-4">
        <h5 className="text-2xl font-bold mb-2">1 day chat App</h5>
        <p>All messages will be deleted at every 00:00 UTC</p>
      </div>
      <div
        className="w-full max-w-5xl bg-background  
            flex items-stretch max-h-screen overflow-hidden"
      >
        {/* Sidebar */}
        <ChatSidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
          selectedChannel={selectedChannel}
          setSelectedChannel={setSelectedChannel}
        />

        {/* Chat Area */}
        <ChatArea
          input={input}
          messages={currentMessages}
          handleSend={handleSend}
          setInput={setInput}
          selectedUser={selectedUser}
          selectedChannel={selectedChannel}
          handleFetchMore={handleFetchMore}
        />
      </div>
    </div>
  );
};
export default ChatContainer;
