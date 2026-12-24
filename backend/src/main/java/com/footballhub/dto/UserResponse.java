package com.footballhub.dto;

import com.footballhub.entity.Role;
import com.footballhub.entity.User;
import java.util.Set;
import java.util.TreeSet;
import java.util.stream.Collectors;

public record UserResponse(Long id, String username, String email,
                           String displayName, Set<String> roles) {

    public static UserResponse from(User u) {
        Set<String> roleNames = u.getRoles().stream()
                .map(Role::getName)
                .collect(Collectors.toCollection(TreeSet::new));
        return new UserResponse(u.getId(), u.getUsername(), u.getEmail(),
                u.getDisplayName(), roleNames);
    }
}