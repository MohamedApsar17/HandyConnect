package com.handyconnect.dto;

import com.handyconnect.entity.User;
import jakarta.validation.constraints.*;

public class AuthDTO {

    public static class RegisterRequest {
        @NotBlank private String name;
        @NotBlank @Email private String email;
        @NotBlank @Size(min = 6) private String password;
        private String phone;
        private String address;
        private Double latitude;
        private Double longitude;
        private User.Role role = User.Role.USER;

        public String getName() { return name; }
        public String getEmail() { return email; }
        public String getPassword() { return password; }
        public String getPhone() { return phone; }
        public String getAddress() { return address; }
        public Double getLatitude() { return latitude; }
        public Double getLongitude() { return longitude; }
        public User.Role getRole() { return role; }

        public void setName(String name) { this.name = name; }
        public void setEmail(String email) { this.email = email; }
        public void setPassword(String password) { this.password = password; }
        public void setPhone(String phone) { this.phone = phone; }
        public void setAddress(String address) { this.address = address; }
        public void setLatitude(Double latitude) { this.latitude = latitude; }
        public void setLongitude(Double longitude) { this.longitude = longitude; }
        public void setRole(User.Role role) { this.role = role; }
    }

    public static class LoginRequest {
        @NotBlank @Email private String email;
        @NotBlank private String password;

        public String getEmail() { return email; }
        public String getPassword() { return password; }
        public void setEmail(String email) { this.email = email; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class AuthResponse {
        private String token;
        private String type = "Bearer";
        private Long id;
        private String name;
        private String email;
        private String role;
        private String avatarUrl;

        public AuthResponse() {}

        public String getToken() { return token; }
        public String getType() { return type; }
        public Long getId() { return id; }
        public String getName() { return name; }
        public String getEmail() { return email; }
        public String getRole() { return role; }
        public String getAvatarUrl() { return avatarUrl; }

        public void setToken(String token) { this.token = token; }
        public void setType(String type) { this.type = type; }
        public void setId(Long id) { this.id = id; }
        public void setName(String name) { this.name = name; }
        public void setEmail(String email) { this.email = email; }
        public void setRole(String role) { this.role = role; }
        public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

        public static Builder builder() { return new Builder(); }

        public static class Builder {
            private final AuthResponse r = new AuthResponse();
            public Builder token(String v) { r.token = v; return this; }
            public Builder id(Long v) { r.id = v; return this; }
            public Builder name(String v) { r.name = v; return this; }
            public Builder email(String v) { r.email = v; return this; }
            public Builder role(String v) { r.role = v; return this; }
            public Builder avatarUrl(String v) { r.avatarUrl = v; return this; }
            public AuthResponse build() { return r; }
        }
    }
}
