package com.pas.service;

import com.pas.dto.AuthenticationRequest;
import com.pas.dto.AuthenticationResponse;
import com.pas.dto.RegisterRequest;
import com.pas.model.User;
import com.pas.repository.UserRepository;
import com.pas.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public String register(RegisterRequest request) {
        var user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .contactNumber(request.getContactNumber())
                .role(request.getRole())
                .age(request.getAge())
                .gender(request.getGender())
                .qualification(request.getQualification())
                .specialization(request.getSpecialization())
                .clinicAddress(request.getClinicAddress())
                .fees(request.getFees())
                .enabled(false) // Verification required
                .build();
        userRepository.save(user);

        // Mocking email sending
        System.out.println("Verification email sent to: " + request.getEmail());
        return "Registration successful. Please verify your email.";
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()));
        var user = userRepository.findByEmail(request.getEmail())
                .orElseThrow();

        if (!user.isEnabled()) {
            throw new RuntimeException("Email not verified");
        }

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .role(user.getRole())
                .build();
    }

    public String verifyEmail(String email) {
        var user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setEnabled(true);
        userRepository.save(user);
        return "Email verified successfully. You can now login.";
    }
}
