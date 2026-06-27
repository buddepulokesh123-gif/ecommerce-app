package com.store.ecommerce.service;

import com.store.ecommerce.dto.auth.AuthResponse;
import com.store.ecommerce.dto.auth.LoginRequest;
import com.store.ecommerce.dto.auth.RegisterRequest;
import com.store.ecommerce.exception.BadRequestException;
import com.store.ecommerce.model.Cart;
import com.store.ecommerce.model.User;
import com.store.ecommerce.repository.CartRepository;
import com.store.ecommerce.repository.UserRepository;
import com.store.ecommerce.security.JwtUtil;
import com.store.ecommerce.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("An account with this email already exists");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhone(request.getPhone());
        user.setAddress(request.getAddress());
        user.setRole(User.Role.USER);

        User savedUser = userRepository.save(user);

        // create an empty cart for the new user
        Cart cart = new Cart();
        cart.setUser(savedUser);
        cartRepository.save(cart);

        UserPrincipal principal = new UserPrincipal(savedUser);
        String token = jwtUtil.generateToken(principal);

        return new AuthResponse(token, savedUser.getId(), savedUser.getFullName(),
                savedUser.getEmail(), savedUser.getRole().name());
    }

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadRequestException("Invalid email or password"));

        UserPrincipal principal = new UserPrincipal(user);
        String token = jwtUtil.generateToken(principal);

        return new AuthResponse(token, user.getId(), user.getFullName(), user.getEmail(), user.getRole().name());
    }
}
