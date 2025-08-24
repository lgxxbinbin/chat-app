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
import { generateMessageId, sortMessagesByDatetime } from '@/utils';
import { users } from '@/mocks/chatMock';

const ChatContainer = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [selectedChannel, setSelectedChannel] = useState<ChannelName>(channels[0]);
  const [input, setInput] = useState(() => {
    // Load saved input from localStorage on component mount
    const savedInput = localStorage.getItem('chatInput');
    return savedInput || '';
  });
  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);

  const [showLoadOldBtn, setShowLoadOldBtn] = useState(true);
  const [showLoadNewBtn, setShowLoadNewBtn] = useState(true);

  // Reset load more buttons when channel or user changes
  useEffect(() => {
    setShowLoadOldBtn(true);
    setShowLoadNewBtn(true);
    localStorage.removeItem('chatInput');
    setInput('');
  }, [selectedChannel, selectedUser]);

  // Save input to localStorage whenever it changes
  useEffect(() => {
    if (input) {
      localStorage.setItem('chatInput', input);
    } else {
      localStorage.removeItem('chatInput');
    }
  }, [input]);

  const channelId = mappingToChannelId[selectedChannel];

  const {
    data,
    fetchMore,
    loading: isLoadingMessages,
  } = useQuery(FETCH_LATEST_MESSAGES, {
    variables: { channelId },
  });

  const [postMessage, { loading }] = useMutation(POST_MESSAGE);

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

      const fetchedMessages = result.data?.fetchMoreMessages || [];

      // Update load more button visibility based on response
      if (old) {
        setShowLoadOldBtn(fetchedMessages.length > 0);
      } else {
        setShowLoadNewBtn(fetchedMessages.length > 0);
      }

      if (fetchedMessages.length > 0) {
        const newMessages: ChatMessage[] = fetchedMessages.map((msg: Message) => ({
          messageId: msg.messageId,
          text: msg.text,
          datetime: msg.datetime,
          time: new Date(msg.datetime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          userId: msg.userId,
        }));

        const scrollContainer = document.querySelector('.chat-container');
        const scrollPosition = scrollContainer?.scrollTop;
        const scrollHeight = scrollContainer?.scrollHeight;

        setCurrentMessages((prevMessages) => {
          const allMessages = old
            ? [...newMessages, ...prevMessages]
            : [...prevMessages, ...newMessages];

          // Sort messages by datetime
          const sortedMessages = sortMessagesByDatetime(allMessages);

          // After state update, restore scroll position for older messages
          if (old && scrollPosition !== undefined && scrollHeight !== undefined) {
            requestAnimationFrame(() => {
              const newScrollHeight = scrollContainer?.scrollHeight;
              if (newScrollHeight !== undefined && scrollContainer) {
                scrollContainer.scrollTop = scrollPosition + (newScrollHeight - scrollHeight);
              }
            });
          }

          return sortedMessages;
        });
      }
    } catch (error) {
      console.error('Error fetching more messages:', error);
    }
  };

  useEffect(() => {
    if (data?.fetchLatestMessages) {
      const messages: ChatMessage[] = data.fetchLatestMessages.map((msg: Message) => ({
        messageId: msg.messageId,
        text: msg.text,
        datetime: msg.datetime,
        time: new Date(msg.datetime).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        userId: msg.userId,
      }));
      const sortedMessages = sortMessagesByDatetime(messages);
      setCurrentMessages(sortedMessages);
    }
  }, [data?.fetchLatestMessages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const now = new Date();
    const newMessageError: ChatMessage = {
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
      const { data } = await postMessage({
        variables: {
          channelId,
          text: input,
          userId: selectedUser.userId,
        },
      });
      const { postMessage: postMessageData } = data || {};

      setCurrentMessages((prevMessages) => [
        ...prevMessages,
        {
          ...postMessageData,
          time: new Date(postMessageData.datetime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          status: 'sent',
        },
      ]);
      return Promise.resolve();
    } catch (error) {
      console.error('Failed to send message:', error);
      setCurrentMessages((prevMessages) => [
        ...prevMessages,
        { ...newMessageError, status: 'error' },
      ]);
    } finally {
      localStorage.removeItem('chatInput'); // Clear saved input after successful send
      setInput('');
    }
  };

  return (
    <div className="h-screen max-w-5xl mx-auto flex flex-col overflow-hidden">
      <div className="flex flex-col p-4">
        <h5 className="text-2xl font-bold">1 day chat App</h5>
        <p>All messages will be deleted at every 00:00 UTC</p>
      </div>
      <div className="flex-1 w-full max-w-5xl bg-background flex items-stretch overflow-hidden">
        <ChatSidebar
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
          selectedChannel={selectedChannel}
          setSelectedChannel={setSelectedChannel}
        />

        <ChatArea
          input={input}
          messages={currentMessages}
          handleSend={handleSend}
          setInput={setInput}
          selectedUser={selectedUser}
          selectedChannel={selectedChannel}
          handleFetchMore={handleFetchMore}
          hasOlderMessages={showLoadOldBtn}
          hasNewerMessages={showLoadNewBtn}
          isSending={loading}
          isLoadingMessages={isLoadingMessages}
        />
      </div>
    </div>
  );
};
export default ChatContainer;
