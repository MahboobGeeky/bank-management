package com.example.bankmanagement.repository;

import java.util.List;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.example.bankmanagement.model.BankTransaction;

public interface TransactionRepository extends MongoRepository<BankTransaction, String> {
    List<BankTransaction> findByFromAccountIdOrToAccountIdOrderByCreatedAtDesc(String fromAccountId, String toAccountId);
    List<BankTransaction> findTop25ByOrderByCreatedAtDesc();
}
