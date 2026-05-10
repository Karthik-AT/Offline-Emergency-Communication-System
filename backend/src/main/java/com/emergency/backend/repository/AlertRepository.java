package com.emergency.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.emergency.backend.model.Alert;

public interface AlertRepository extends JpaRepository<Alert, Long> {

}