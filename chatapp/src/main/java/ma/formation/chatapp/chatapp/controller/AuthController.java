package ma.formation.chatapp.chatapp.controller;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import ma.formation.chatapp.chatapp.dto.AuthResponse;
import ma.formation.chatapp.chatapp.dto.LoginRequest;
import ma.formation.chatapp.chatapp.dto.RegisterRequest;
import ma.formation.chatapp.chatapp.dto.UserDTO;
import ma.formation.chatapp.chatapp.security.JwtUtil;
import ma.formation.chatapp.chatapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class AuthController {

    private final UserService userService;
    private final JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request, HttpServletResponse response) {
        try {
            // Generate tokens first
            String refreshToken = jwtUtil.generateRefreshToken(request.getUsername());

            // Pass refresh token to register method to save in DB
            UserDTO newUser = userService.register(request, refreshToken);

            // Generate access token
            String accessToken = jwtUtil.generateAccessToken(newUser.getUsername());

            setAuthCookies(response, accessToken, refreshToken);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new AuthResponse(newUser, "Registration successful"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request, HttpServletResponse response) {
        try {
            UserDTO loggedInUser = userService.login(request);

            String accessToken = jwtUtil.generateAccessToken(loggedInUser.getUsername());
            String refreshToken = jwtUtil.generateRefreshToken(loggedInUser.getUsername());

            setAuthCookies(response, accessToken, refreshToken);

            return ResponseEntity.ok(new AuthResponse(loggedInUser, "Login successful"));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(@CookieValue(name = "refreshToken", required = false) String refreshToken,
                                     HttpServletResponse response) {
        try {
            if (refreshToken == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("No refresh token provided");
            }

            String newAccessToken = userService.refreshAccessToken(refreshToken);

            // Set new access token cookie
            Cookie cookie = new Cookie("accessToken", newAccessToken);
            cookie.setHttpOnly(true);
            cookie.setSecure(false); // Set to true in production with HTTPS
            cookie.setPath("/");
            cookie.setMaxAge(15 * 60); // 15 minutes
            response.addCookie(cookie);

            return ResponseEntity.ok().body("Token refreshed successfully");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(e.getMessage());
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(Authentication authentication, HttpServletResponse response) {
        try {
            if (authentication != null && authentication.getName() != null) {
                userService.logout(authentication.getName());
            }

            clearAuthCookies(response);

            return ResponseEntity.ok().body("Logout successful");
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    @GetMapping("/connected")
    public ResponseEntity<List<UserDTO>> getConnectedUsers() {
        List<UserDTO> connectedUsers = userService.getConnectedUsers();
        return ResponseEntity.ok(connectedUsers);
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Not authenticated");
        }

        try {
            var user = userService.getUserByUsername(authentication.getName());
            UserDTO userDTO = new UserDTO(user.getId(), user.getUsername(), user.getConnected());
            return ResponseEntity.ok(userDTO);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        }
    }

    private void setAuthCookies(HttpServletResponse response, String accessToken, String refreshToken) {
        // Access Token Cookie (short-lived)
        Cookie accessCookie = new Cookie("accessToken", accessToken);
        accessCookie.setHttpOnly(true);
        accessCookie.setSecure(false); // Set to true in production with HTTPS
        accessCookie.setPath("/");
        accessCookie.setMaxAge(15 * 60); // 15 minutes
        response.addCookie(accessCookie);

        // Refresh Token Cookie (long-lived)
        Cookie refreshCookie = new Cookie("refreshToken", refreshToken);
        refreshCookie.setHttpOnly(true);
        refreshCookie.setSecure(false); // Set to true in production with HTTPS
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(7 * 24 * 60 * 60); // 7 days
        response.addCookie(refreshCookie);
    }

    private void clearAuthCookies(HttpServletResponse response) {
        Cookie accessCookie = new Cookie("accessToken", null);
        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(0);
        response.addCookie(accessCookie);

        Cookie refreshCookie = new Cookie("refreshToken", null);
        refreshCookie.setHttpOnly(true);
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(0);
        response.addCookie(refreshCookie);
    }
}
