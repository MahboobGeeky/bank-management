package com.example.bankmanagement.dto;

import com.example.bankmanagement.model.AccountType;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record AccountUpdateRequest(
        @NotBlank String holderName,
        @Email @NotBlank String email,
        @NotBlank String phone,
        @NotNull AccountType accountType,
        boolean active
) {
}
