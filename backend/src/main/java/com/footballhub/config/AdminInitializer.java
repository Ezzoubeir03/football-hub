package com.footballhub.config;

import com.footballhub.service.AuthService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
public class AdminInitializer implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInitializer.class);

    private final AuthService authService;
    private final String username;
    private final String email;
    private final String password;

    public AdminInitializer(AuthService authService,
                            @Value("${app.admin.username:}") String username,
                            @Value("${app.admin.email:}") String email,
                            @Value("${app.admin.password:}") String password) {
        this.authService = authService;
        this.username = username;
        this.email = email;
        this.password = password;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (username.isBlank() || email.isBlank() || password.isBlank()) {
            log.info("No initial admin configured (FH_ADMIN_* variables not set).");
            return;
        }
        if (password.length() < 8 || password.length() > 72) {
            log.warn("Initial admin password must be 8 to 72 characters; admin not created.");
            return;
        }
        boolean created = authService.createAdminIfMissing(username, email, password);
        if (created) {
            log.info("Created initial admin user '{}'.", username);
        } else {
            log.info("Initial admin '{}' already exists; nothing changed.", username);
        }
    }
}