package ma.formation.chatapp.chatapp.controller;

import ma.formation.chatapp.chatapp.dto.ChatMessage;
import ma.formation.chatapp.chatapp.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessagesController {

    private final MessageService messageService;

    /**
     * Endpoint to send/save a new chat message.
     * Maps to POST /api/messages
     */
    @PostMapping
    public ResponseEntity<ChatMessage> sendMessage(@RequestBody ChatMessage chatMessage) {
        try {
            // The service method handles saving the message and converting it back to DTO
            ChatMessage savedMessage = messageService.saveMessage(chatMessage);
            return new ResponseEntity<>(savedMessage, HttpStatus.CREATED);
        } catch (RuntimeException e) {
            // Handle cases where the sender user is not found
            // In a real application, you'd likely use a custom exception and a Global Exception Handler
            // For simplicity, we return a 404 (Not Found) or 400 (Bad Request) depending on the error type
            // Assuming "User not found" is the primary runtime exception from the service
            System.err.println("Error saving message: " + e.getMessage());
            return new ResponseEntity<>(HttpStatus.BAD_REQUEST); // Or 404/401 based on security context
        }
    }

    /**
     * Endpoint to get all messages (mostly for debugging or full history).
     * Maps to GET /api/messages/all
     */
    @GetMapping("/all")
    public ResponseEntity<List<ChatMessage>> getAllMessages() {
        List<ChatMessage> messages = messageService.getAllMessages();
        return ResponseEntity.ok(messages);
    }

    /**
     * Endpoint to get a limited number of the most recent messages.
     * Maps to GET /api/messages/recent?limit=100
     */
    @GetMapping("/recent")
    public ResponseEntity<List<ChatMessage>> getRecentMessages(@RequestParam(defaultValue = "100") int limit) {
        // We use a default value of 100 as an example, matching the service's current logic
        List<ChatMessage> messages = messageService.getRecentMessages(limit);
        return ResponseEntity.ok(messages);
    }
}