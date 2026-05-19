package com.example.bankmanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.example.bankmanagement.dto.AccountRequest;
import com.example.bankmanagement.dto.AccountUpdateRequest;
import com.example.bankmanagement.dto.MoneyRequest;
import com.example.bankmanagement.dto.TransferRequest;
import com.example.bankmanagement.model.Account;
import com.example.bankmanagement.model.BankTransaction;
import com.example.bankmanagement.service.AccountService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api")
public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("/accounts")
    public List<Account> accounts() {
        return accountService.findAll();
    }

    @GetMapping("/accounts/{id}")
    public Account account(@PathVariable String id) {
        return accountService.findById(id);
    }

    @PostMapping("/accounts")
    @ResponseStatus(HttpStatus.CREATED)
    public Account create(@Valid @RequestBody AccountRequest request) {
        return accountService.create(request);
    }

    @PutMapping("/accounts/{id}")
    public Account update(@PathVariable String id, @Valid @RequestBody AccountUpdateRequest request) {
        return accountService.update(id, request);
    }

    @DeleteMapping("/accounts/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id) {
        accountService.delete(id);
    }

    @PostMapping("/accounts/{id}/deposit")
    public Account deposit(@PathVariable String id, @Valid @RequestBody MoneyRequest request) {
        return accountService.deposit(id, request);
    }

    @PostMapping("/accounts/{id}/withdraw")
    public Account withdraw(@PathVariable String id, @Valid @RequestBody MoneyRequest request) {
        return accountService.withdraw(id, request);
    }

    @PostMapping("/transfers")
    @ResponseStatus(HttpStatus.CREATED)
    public void transfer(@Valid @RequestBody TransferRequest request) {
        accountService.transfer(request);
    }

    @GetMapping("/accounts/{id}/transactions")
    public List<BankTransaction> transactionsForAccount(@PathVariable String id) {
        return accountService.transactionsForAccount(id);
    }

    @GetMapping("/transactions/recent")
    public List<BankTransaction> recentTransactions() {
        return accountService.recentTransactions();
    }
}
