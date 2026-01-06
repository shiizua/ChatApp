package ma.formation.chatapp.chatapp.service;

import ma.formation.chatapp.chatapp.dto.LoginRequest;
import ma.formation.chatapp.chatapp.dto.RegisterRequest;
import ma.formation.chatapp.chatapp.dto.UserDTO;
import ma.formation.chatapp.chatapp.entity.User;
import ma.formation.chatapp.chatapp.repository.UserRepository;
import ma.formation.chatapp.chatapp.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Transactional
    public UserDTO register(RegisterRequest request, String refreshToken) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // Hash password
        user.setConnected(true); // Set connected to true on registration
        user.setRefreshToken(refreshToken); // Store refresh token

        user = userRepository.save(user);
        return convertToDTO(user);
    }

    @Transactional
    public UserDTO login(LoginRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }

        // Generate and store refresh token
        String refreshToken = jwtUtil.generateRefreshToken(user.getUsername());
        user.setRefreshToken(refreshToken);
        user.setConnected(true);
        user = userRepository.save(user);

        return convertToDTO(user);
    }

    @Transactional
    public String refreshAccessToken(String refreshToken) {
        if (!jwtUtil.validateToken(refreshToken)) {
            throw new RuntimeException("Invalid refresh token");
        }

        String username = jwtUtil.extractUsername(refreshToken);
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!refreshToken.equals(user.getRefreshToken())) {
            throw new RuntimeException("Refresh token mismatch");
        }

        return jwtUtil.generateAccessToken(username);
    }

    @Transactional
    public void logout(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setConnected(false);
        user.setRefreshToken(null); // Clear refresh token
        userRepository.save(user);
    }

    public List<UserDTO> getConnectedUsers() {
        return userRepository.findByConnected(true).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private UserDTO convertToDTO(User user) {
        return new UserDTO(user.getId(), user.getUsername(), user.getConnected());
    }
}