package com.example.bankmanagement.service;

import java.math.BigDecimal;
import java.security.SecureRandom;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.example.bankmanagement.dto.AccountRequest;
import com.example.bankmanagement.dto.AccountUpdateRequest;
import com.example.bankmanagement.dto.MoneyRequest;
import com.example.bankmanagement.dto.TransferRequest;
import com.example.bankmanagement.exception.ApiException;
import com.example.bankmanagement.model.Account;
import com.example.bankmanagement.model.BankTransaction;
import com.example.bankmanagement.model.TransactionType;
import com.example.bankmanagement.repository.AccountRepository;
import com.example.bankmanagement.repository.TransactionRepository;

@Service
public class AccountService {
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final SecureRandom random = new SecureRandom();

    public AccountService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    public List<Account> findAll() {
        return accountRepository.findAll();
    }

    public Account findById(String id) {
        return accountRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Account not found"));
    }

    public Account create(AccountRequest request) {
        Account account = new Account();
        account.setAccountNumber(generateAccountNumber());
        account.setHolderName(request.holderName());
        account.setEmail(request.email());
        account.setPhone(request.phone());
        account.setAccountType(request.accountType());
        account.setBalance(request.initialDeposit() == null ? BigDecimal.ZERO : request.initialDeposit());

        Account saved = accountRepository.save(account);
        if (saved.getBalance().compareTo(BigDecimal.ZERO) > 0) {
            record(TransactionType.DEPOSIT, null, saved.getId(), saved.getBalance(), saved.getBalance(), "Opening deposit");
        }
        return saved;
    }

    public Account update(String id, AccountUpdateRequest request) {
        Account account = findById(id);
        account.setHolderName(request.holderName());
        account.setEmail(request.email());
        account.setPhone(request.phone());
        account.setAccountType(request.accountType());
        account.setActive(request.active());
        return accountRepository.save(account);
    }

    public void delete(String id) {
        Account account = findById(id);
        accountRepository.delete(account);
    }

    public Account deposit(String id, MoneyRequest request) {
        Account account = requireActiveAccount(id);
        account.setBalance(account.getBalance().add(request.amount()));
        Account saved = accountRepository.save(account);
        record(TransactionType.DEPOSIT, null, saved.getId(), request.amount(), saved.getBalance(), request.description());
        return saved;
    }

    public Account withdraw(String id, MoneyRequest request) {
        Account account = requireActiveAccount(id);
        ensureSufficientBalance(account, request.amount());
        account.setBalance(account.getBalance().subtract(request.amount()));
        Account saved = accountRepository.save(account);
        record(TransactionType.WITHDRAWAL, saved.getId(), null, request.amount(), saved.getBalance(), request.description());
        return saved;
    }

    public void transfer(TransferRequest request) {
        if (request.fromAccountId().equals(request.toAccountId())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Source and destination accounts must be different");
        }

        Account from = requireActiveAccount(request.fromAccountId());
        Account to = requireActiveAccount(request.toAccountId());
        ensureSufficientBalance(from, request.amount());

        from.setBalance(from.getBalance().subtract(request.amount()));
        to.setBalance(to.getBalance().add(request.amount()));

        Account savedFrom = accountRepository.save(from);
        accountRepository.save(to);
        record(TransactionType.TRANSFER, savedFrom.getId(), to.getId(), request.amount(), savedFrom.getBalance(), request.description());
    }

    public List<BankTransaction> transactionsForAccount(String accountId) {
        findById(accountId);
        return transactionRepository.findByFromAccountIdOrToAccountIdOrderByCreatedAtDesc(accountId, accountId);
    }

    public List<BankTransaction> recentTransactions() {
        return transactionRepository.findTop25ByOrderByCreatedAtDesc();
    }

    private Account requireActiveAccount(String id) {
        Account account = findById(id);
        if (!account.isActive()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Account is inactive");
        }
        return account;
    }

    private void ensureSufficientBalance(Account account, BigDecimal amount) {
        if (account.getBalance().compareTo(amount) < 0) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Insufficient balance");
        }
    }

    private void record(TransactionType type, String fromAccountId, String toAccountId, BigDecimal amount,
                        BigDecimal resultingBalance, String description) {
        BankTransaction transaction = new BankTransaction();
        transaction.setType(type);
        transaction.setFromAccountId(fromAccountId);
        transaction.setToAccountId(toAccountId);
        transaction.setAmount(amount);
        transaction.setResultingBalance(resultingBalance);
        transaction.setDescription(description == null || description.isBlank() ? type.name() : description);
        transactionRepository.save(transaction);
    }

    private String generateAccountNumber() {
        String accountNumber;
        do {
            accountNumber = "10" + (100000000L + Math.abs(random.nextLong()) % 900000000L);
        } while (accountRepository.existsByAccountNumber(accountNumber));
        return accountNumber;
    }
}
