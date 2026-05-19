package com.example.bankmanagement.dto;

import java.math.BigDecimal;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record MoneyRequest(
        @NotNull @Positive BigDecimal amount,
        String description
) {
}
