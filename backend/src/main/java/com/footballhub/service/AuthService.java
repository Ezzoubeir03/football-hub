package com.footballhub.service;

import com.footballhub.dto.RegisterRequest;
import com.footballhub.dto.UserResponse;
import com.footballhub.entity.User;
import com.footballhub.exception.DuplicateResourceException;
import com.footballhub.repository.RoleRepository;
import com.footballhub.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.Set;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, RoleRepository roleRepository,
                       PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserResponse register(RegisterRequest request) {
        User user = create(request.username(), request.email(), request.password(),
                request.displayName(), Set.of("USER"));
        return UserResponse.from(user);
    }

    /** Returns true if the admin was created, false if it already existed. */
    @Transactional
    public boolean createAdminIfMissing(String username, String email, String rawPassword) {
        if (userRepository.existsByUsernameIgnoreCase(username.trim())
                || userRepository.existsByEmailIgnoreCase(email.trim())) {
            return false;
        }
        create(username, email, rawPassword, username, Set.of("USER", "ADMIN"));
        return true;
    }

    private User create(String username, String email, String rawPassword,
                        String displayName, Set<String> roleNames) {
        String cleanUsername = username.trim();
        String cleanEmail = email.trim().toLowerCase();
        if (userRepository.existsByUsernameIgnoreCase(cleanUsername)) {
            throw new DuplicateResourceException("Username already taken");
        }
        if (userRepository.existsByEmailIgnoreCase(cleanEmail)) {
            throw new DuplicateResourceException("Email already registered");
        }
        String shownName = (displayName == null || displayName.isBlank())
                ? cleanUsername : displayName.trim();
        User user = new User(cleanUsername, cleanEmail,
                passwordEncoder.encode(rawPassword), shownName);
        for (String roleName : roleNames) {
            user.addRole(roleRepository.findByName(roleName)
                    .orElseThrow(() -> new IllegalStateException("Role missing: " + roleName)));
        }
        return userRepository.save(user);
    }
}