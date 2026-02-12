package com.pas.dto;

import com.pas.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String contactNumber;
    private Role role;

    // Patient specific
    private Integer age;
    private String gender;

    // Physio specific
    private String qualification;
    private String specialization;
    private String clinicAddress;
    private Double fees;
}
