import { useEffect, useState } from 'react';
import ChatSidebar from '../Sidebar';
import ChatArea from '../ChatArea';
import { useMutation, useQuery } from '@apollo/client';
import { FETCH_LATEST_MESSAGES, FETCH_MORE_MESSAGES, POST_MESSAGE } from '@/graphql/queries';
import {
  MESSAGE_STATUS_ERROR,
  MESSAGE_STATUS_SENT,
  type ChannelName,
  type ChatMessage,
  type Message,
} from '@/model';
import { sortMessagesByDatetime } from '@/utils';
import { createNewMessage, formatMessageTime } from '@/utils/messageUtils';
import { users } from '@/mocks/chatMock';
import { channels, KEY_LOCAL_STORAGE, mappingToChannelId } from '@/constants';

const ChatContainer = () => {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [selectedChannel, setSelectedChannel] = useState<ChannelName>(channels[0]);

  const [input, setInput] = useState(() => {
    const savedInput = localStorage.getItem(KEY_LOCAL_STORAGE.CHAT_INPUT);
    return savedInput || '';
  });

  const [currentMessages, setCurrentMessages] = useState<ChatMessage[]>([]);
  const [showLoadOldBtn, setShowLoadOldBtn] = useState(true);
  const [showLoadNewBtn, setShowLoadNewBtn] = useState(true);

  const channelId = mappingToChannelId[selectedChannel];

  const {
    data,
    fetchMore,
    loading: isLoadingMessages,
  } = useQuery(FETCH_LATEST_MESSAGES, {
    variables: { channelId },
  });

  const [postMessage, { loading }] = useMutation(POST_MESSAGE);

  useEffect(() => {
    if (input) {
      localStorage.setItem(KEY_LOCAL_STORAGE.CHAT_INPUT, input);
    } else {
      localStorage.removeItem(KEY_LOCAL_STORAGE.CHAT_INPUT);
    }
  }, [input]);

  useEffect(() => {
    if (data?.fetchLatestMessages) {
      const messages: ChatMessage[] = data.fetchLatestMessages.map((msg: Message) => ({
        messageId: msg.messageId,
        text: msg.text,
        datetime: msg.datetime,
        time: formatMessageTime(msg.datetime),
        userId: msg.userId,
      }));
      const sortedMessages = sortMessagesByDatetime(messages);
      setCurrentMessages(sortedMessages);
    }
  }, [data?.fetchLatestMessages]);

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
          time: formatMessageTime(msg.datetime),
          userId: msg.userId,
        }));

        const scrollContainer = document.querySelector('.chat-container');
        const scrollPosition = scrollContainer?.scrollTop;
        const scrollHeight = scrollContainer?.scrollHeight;

        setCurrentMessages((prevMessages) => {
          const allMessages = old
            ? [...newMessages, ...prevMessages]
            : [...prevMessages, ...newMessages];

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

  const handleSend = async () => {
    if (!input.trim()) return;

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
          time: formatMessageTime(postMessageData.datetime),
          status: MESSAGE_STATUS_SENT,
        },
      ]);
      return Promise.resolve();
    } catch (error) {
      const newMessageError = createNewMessage(input, selectedUser.userId);

      setCurrentMessages((prevMessages) => [
        ...prevMessages,
        { ...newMessageError, status: MESSAGE_STATUS_ERROR },
      ]);
    } finally {
      localStorage.removeItem(KEY_LOCAL_STORAGE.CHAT_INPUT);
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
          setInput={setInput}
          setShowLoadOldBtn={setShowLoadOldBtn}
          setShowLoadNewBtn={setShowLoadNewBtn}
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
