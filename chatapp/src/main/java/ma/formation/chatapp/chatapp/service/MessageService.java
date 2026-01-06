package ma.formation.chatapp.chatapp.service;

import ma.formation.chatapp.chatapp.dto.ChatMessage;
import ma.formation.chatapp.chatapp.entity.Message;
import ma.formation.chatapp.chatapp.entity.User;
import ma.formation.chatapp.chatapp.repository.MessageRepository;
import ma.formation.chatapp.chatapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    @Transactional
    public ChatMessage saveMessage(ChatMessage chatMessage) {
        User sender = userRepository.findByUsername(chatMessage.getSender())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Message message = new Message();
        message.setSender(sender);
        message.setContent(chatMessage.getContent());
        message.setAudioPath(chatMessage.getAudioPath());
        message.setType(Message.MessageType.valueOf(chatMessage.getType().name()));

        message = messageRepository.save(message);

        return convertToDTO(message);
    }

    public List<ChatMessage> getAllMessages() {
        return messageRepository.findAllByOrderByTimestampAsc().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public List<ChatMessage> getRecentMessages(int limit) {
        List<Message> messages = messageRepository.findTop100ByOrderByTimestampDesc();
        // Reverse to get chronological order
        return messages.stream()
                .map(this::convertToDTO)
                .sorted((a, b) -> Long.compare(a.getTimestamp(), b.getTimestamp()))
                .collect(Collectors.toList());
    }

    private ChatMessage convertToDTO(Message message) {
        ChatMessage dto = new ChatMessage();
        dto.setId(message.getId());
        dto.setSender(message.getSender().getUsername());
        dto.setContent(message.getContent());
        dto.setAudioPath(message.getAudioPath());
        dto.setTimestamp(message.getTimestamp());
        dto.setType(ChatMessage.MessageType.valueOf(message.getType().name()));
        return dto;
    }
}