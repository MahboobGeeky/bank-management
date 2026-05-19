package com.example.bankmanagement.dto;

import java.math.BigDecimal;

import com.example.bankmanagement.model.AccountType;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;

public record AccountRequest(
        @NotBlank String holderName,
        @Email @NotBlank String email,
        @NotBlank String phone,
        @NotNull AccountType accountType,
        @PositiveOrZero BigDecimal initialDeposit
) {
}
